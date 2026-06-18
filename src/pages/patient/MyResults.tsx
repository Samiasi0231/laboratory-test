import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle
} from "@/components/ui/dialog";
import {
  FileText, Download, Eye, CheckCircle, Clock,
  AlertCircle, ChevronRight, Printer, Share2
} from "lucide-react";

type ResultStatus = "Ready" | "Released" | "Pending";

interface Parameter {
  name: string;
  value: string;
  unit: string;
  low: string;
  high: string;
  flag?: "L" | "H";
}

interface TestResult {
  id: string;
  test: string;
  date: string;
  lab: string;
  status: ResultStatus;
  abnormal: boolean;
  doctor?: string;
  parameters: Parameter[];
  interpretation?: string;
}

const results: TestResult[] = [
  {
    id: "RES-001", test: "Full Blood Count", date: "Jun 17, 2024", lab: "HealthFirst Laboratories",
    status: "Ready", abnormal: false, doctor: "Dr. Nnenna Okafor",
    interpretation: "All parameters within normal reference range. No significant findings.",
    parameters: [
      { name: "Haemoglobin", value: "13.2", unit: "g/dL", low: "12.0", high: "16.0" },
      { name: "White Blood Cells", value: "7.4", unit: "×10⁹/L", low: "4.0", high: "11.0" },
      { name: "Platelets", value: "245", unit: "×10⁹/L", low: "150", high: "400" },
      { name: "Packed Cell Volume", value: "40.1", unit: "%", low: "36", high: "46" },
      { name: "MCV", value: "86", unit: "fL", low: "80", high: "100" },
      { name: "MCH", value: "28.4", unit: "pg", low: "27", high: "33" },
      { name: "MCHC", value: "33.2", unit: "g/dL", low: "32", high: "36" },
      { name: "Neutrophils", value: "62", unit: "%", low: "40", high: "75" },
    ],
  },
  {
    id: "RES-002", test: "Blood Glucose (Fasting)", date: "Jun 05, 2024", lab: "HealthFirst Laboratories",
    status: "Released", abnormal: false, doctor: "Dr. Nnenna Okafor",
    interpretation: "Fasting blood glucose is within normal limits.",
    parameters: [
      { name: "Fasting Blood Glucose", value: "5.6", unit: "mmol/L", low: "3.9", high: "5.6" },
    ],
  },
  {
    id: "RES-003", test: "Liver Function Test", date: "May 20, 2024", lab: "HealthFirst Laboratories",
    status: "Released", abnormal: true, doctor: "Dr. Nnenna Okafor",
    interpretation: "ALT is mildly elevated. Recommend dietary modification and follow-up in 4–6 weeks.",
    parameters: [
      { name: "Total Bilirubin", value: "14.2", unit: "μmol/L", low: "5", high: "21" },
      { name: "Direct Bilirubin", value: "4.1", unit: "μmol/L", low: "0", high: "8" },
      { name: "ALT (SGPT)", value: "68", unit: "U/L", low: "7", high: "56", flag: "H" },
      { name: "AST (SGOT)", value: "38", unit: "U/L", low: "10", high: "40" },
      { name: "Alkaline Phosphatase", value: "82", unit: "U/L", low: "44", high: "147" },
      { name: "Total Protein", value: "72", unit: "g/L", low: "60", high: "83" },
      { name: "Albumin", value: "42", unit: "g/L", low: "35", high: "50" },
    ],
  },
  {
    id: "RES-004", test: "Malaria Parasite", date: "Apr 28, 2024", lab: "HealthFirst Laboratories",
    status: "Released", abnormal: false, doctor: "Dr. Nnenna Okafor",
    interpretation: "No malaria parasites detected.",
    parameters: [
      { name: "Malaria Parasite", value: "Not Seen", unit: "", low: "—", high: "—" },
      { name: "Species", value: "N/A", unit: "", low: "—", high: "—" },
    ],
  },
];

const isOutOfRange = (p: Parameter) => {
  const val = parseFloat(p.value);
  if (isNaN(val)) return false;
  return val < parseFloat(p.low) || val > parseFloat(p.high);
};

export default function MyResults() {
  const [activeTab, setActiveTab] = useState("All");
  const [selected, setSelected] = useState<TestResult | null>(null);

  const filtered = results.filter(r => {
    if (activeTab === "New") return r.status === "Ready";
    if (activeTab === "Abnormal") return r.abnormal;
    return true;
  });

  const tabCounts = [
    { t: "All", c: results.length },
    { t: "New", c: results.filter(r => r.status === "Ready").length },
    { t: "Abnormal", c: results.filter(r => r.abnormal).length },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold">Test Results</h2>
        <p className="text-sm text-muted-foreground">{results.length} results on record</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="shadow-card p-4 text-center">
          <p className="text-2xl font-bold text-primary">{results.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Total Results</p>
        </Card>
        <Card className="shadow-card p-4 text-center border-primary/30">
          <p className="text-2xl font-bold text-primary">{results.filter(r => r.status === "Ready").length}</p>
          <p className="text-xs text-muted-foreground mt-1">New Ready</p>
        </Card>
        <Card className="shadow-card p-4 text-center border-warning/30">
          <p className="text-2xl font-bold text-warning">{results.filter(r => r.abnormal).length}</p>
          <p className="text-xs text-muted-foreground mt-1">Need Attention</p>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="gap-1">
          {tabCounts.map(({ t, c }) => (
            <TabsTrigger key={t} value={t} className="gap-2 text-xs">
              {t} <Badge variant="secondary" className="text-[10px] h-4 px-1.5">{c}</Badge>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Results list */}
      <div className="space-y-3">
        {filtered.map(r => (
          <Card key={r.id} className={`shadow-card cursor-pointer hover:border-primary/40 transition-colors ${r.status === "Ready" ? "border-primary/30 bg-primary/5" : ""}`}
            onClick={() => setSelected(r)}>
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  r.status === "Ready" ? "bg-primary text-white shadow-glow" :
                  r.abnormal ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground"
                }`}>
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold">{r.test}</p>
                    {r.status === "Ready" && (
                      <Badge className="bg-primary text-primary-foreground text-[10px] px-1.5">New</Badge>
                    )}
                    {r.abnormal && (
                      <Badge variant="outline" className="text-[10px] px-1.5 border-warning/40 text-warning gap-1">
                        <AlertCircle className="w-2.5 h-2.5" />Attention
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{r.date} · {r.lab}</p>
                  {r.doctor && <p className="text-xs text-muted-foreground">Reviewed by {r.doctor}</p>}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Badge variant="outline" className={`text-xs ${
                    r.status === "Ready" ? "border-primary/30 text-primary" : "border-success/30 text-success"
                  }`}>
                    {r.status === "Ready" ? <Clock className="w-3 h-3 mr-1 inline" /> : <CheckCircle className="w-3 h-3 mr-1 inline" />}
                    {r.status}
                  </Badge>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detail dialog */}
      <Dialog open={!!selected} onOpenChange={v => !v && setSelected(null)}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              {selected?.test}
            </DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              {/* Meta */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="space-y-1 p-3 bg-muted/30 rounded-lg">
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-medium">{selected.date}</p>
                </div>
                <div className="space-y-1 p-3 bg-muted/30 rounded-lg">
                  <p className="text-xs text-muted-foreground">Laboratory</p>
                  <p className="font-medium text-xs">{selected.lab}</p>
                </div>
              </div>

              {/* Abnormal alert */}
              {selected.abnormal && (
                <div className="flex items-start gap-3 p-3 bg-warning/10 border border-warning/30 rounded-xl">
                  <AlertCircle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-warning">Attention Needed</p>
                    <p className="text-xs text-muted-foreground mt-0.5">One or more values are outside the reference range. Please consult your doctor.</p>
                  </div>
                </div>
              )}

              {/* Parameters table */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Parameters</p>
                <div className="border border-border rounded-xl overflow-hidden">
                  <div className="grid grid-cols-4 gap-0 bg-muted/40 px-3 py-2 text-xs font-semibold text-muted-foreground">
                    <span className="col-span-2">Parameter</span>
                    <span>Value</span>
                    <span>Reference</span>
                  </div>
                  <div className="divide-y divide-border">
                    {selected.parameters.map(p => {
                      const abnorm = isOutOfRange(p);
                      return (
                        <div key={p.name} className={`grid grid-cols-4 gap-0 px-3 py-2.5 text-sm ${abnorm ? "bg-warning/5" : ""}`}>
                          <span className="col-span-2 text-xs">{p.name}</span>
                          <span className={`font-semibold text-xs flex items-center gap-1 ${
                            abnorm ? "text-warning" : "text-foreground"
                          }`}>
                            {p.value}
                            {p.flag && <span className="text-[10px] bg-warning/20 text-warning px-1 rounded">{p.flag}</span>}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {p.low !== "—" ? `${p.low}–${p.high}` : "—"} <span className="text-[10px]">{p.unit}</span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Interpretation */}
              {selected.interpretation && (
                <div className="p-3 bg-muted/30 rounded-xl">
                  <p className="text-xs font-semibold text-muted-foreground mb-1">Doctor's Interpretation</p>
                  <p className="text-sm leading-relaxed">{selected.interpretation}</p>
                  {selected.doctor && <p className="text-xs text-muted-foreground mt-2">— {selected.doctor}</p>}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 gap-2" size="sm">
                  <Download className="w-3.5 h-3.5" />Download PDF
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Printer className="w-3.5 h-3.5" />Print
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Share2 className="w-3.5 h-3.5" />Share
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
