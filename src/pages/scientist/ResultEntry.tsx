import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertTriangle, FlaskConical, Paperclip, Send,
  ChevronDown, ChevronUp, Info, CheckCircle
} from "lucide-react";
import { tests, type Test } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

// Test parameter templates
const testTemplates: Record<string, { param: string; unit: string; refRange: string; }[]> = {
  'Full Blood Count': [
    { param: 'WBC', unit: 'x10³/µL', refRange: '4.5–11.0' },
    { param: 'RBC', unit: 'x10⁶/µL', refRange: '4.5–5.5' },
    { param: 'Hemoglobin', unit: 'g/dL', refRange: '12.0–16.0' },
    { param: 'Hematocrit', unit: '%', refRange: '37–47' },
    { param: 'MCV', unit: 'fL', refRange: '80–100' },
    { param: 'MCH', unit: 'pg', refRange: '27–33' },
    { param: 'MCHC', unit: 'g/dL', refRange: '32–36' },
    { param: 'Platelets', unit: 'x10³/µL', refRange: '150–400' },
  ],
  'Liver Function Test': [
    { param: 'Total Bilirubin', unit: 'mg/dL', refRange: '0.2–1.2' },
    { param: 'Direct Bilirubin', unit: 'mg/dL', refRange: '0.0–0.3' },
    { param: 'AST (SGOT)', unit: 'U/L', refRange: '10–40' },
    { param: 'ALT (SGPT)', unit: 'U/L', refRange: '7–56' },
    { param: 'ALP', unit: 'U/L', refRange: '44–147' },
    { param: 'Albumin', unit: 'g/dL', refRange: '3.5–5.0' },
    { param: 'Total Protein', unit: 'g/dL', refRange: '6.0–8.3' },
  ],
  'Malaria Parasite': [
    { param: 'Parasite Species', unit: '', refRange: 'None' },
    { param: 'Parasite Density', unit: 'parasites/µL', refRange: 'Negative' },
    { param: 'Stage', unit: '', refRange: 'N/A' },
    { param: 'Gametocytes', unit: '', refRange: 'Absent' },
  ],
  'Urinalysis': [
    { param: 'Color', unit: '', refRange: 'Yellow' },
    { param: 'Clarity', unit: '', refRange: 'Clear' },
    { param: 'pH', unit: '', refRange: '4.5–8.0' },
    { param: 'Specific Gravity', unit: '', refRange: '1.005–1.030' },
    { param: 'Protein', unit: '', refRange: 'Negative' },
    { param: 'Glucose', unit: '', refRange: 'Negative' },
    { param: 'Ketones', unit: '', refRange: 'Negative' },
    { param: 'Blood', unit: '', refRange: 'Negative' },
    { param: 'WBC', unit: '/HPF', refRange: '0–5' },
    { param: 'RBC', unit: '/HPF', refRange: '0–2' },
  ],
  'Blood Glucose': [
    { param: 'Fasting Blood Glucose', unit: 'mmol/L', refRange: '3.9–5.5' },
    { param: '2-hr Post-Prandial', unit: 'mmol/L', refRange: '<7.8' },
    { param: 'HbA1c', unit: '%', refRange: '<5.7' },
  ],
  'Hepatitis B': [
    { param: 'HBsAg', unit: '', refRange: 'Non-Reactive' },
    { param: 'Anti-HBs', unit: 'mIU/mL', refRange: '>10 (immune)' },
    { param: 'HBeAg', unit: '', refRange: 'Non-Reactive' },
    { param: 'Anti-HBc (IgM)', unit: '', refRange: 'Non-Reactive' },
  ],
};

const defaultTemplate = [
  { param: 'Result', unit: '', refRange: '' },
  { param: 'Interpretation', unit: '', refRange: '' },
];

export default function ResultEntry() {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();

  const inProgressTests = tests.filter(t =>
    (t.status === 'In Progress' || t.status === 'Pending') &&
    t.assignedTo === 'Dr. Chidi Nwosu'
  );

  const preselected = (location.state as { test?: Test })?.test;
  const [selectedTestId, setSelectedTestId] = useState(preselected?.id ?? inProgressTests[0]?.id ?? '');
  const selectedTest = inProgressTests.find(t => t.id === selectedTestId) ?? inProgressTests[0];

  const template = testTemplates[selectedTest?.testType ?? ''] ?? defaultTemplate;
  const [values, setValues] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const setValue = (param: string, val: string) => {
    setValues(prev => ({ ...prev, [param]: val }));
  };

  const filledCount = Object.values(values).filter(v => v.trim() !== '').length;
  const progress = Math.round((filledCount / template.length) * 100);
  const isComplete = filledCount === template.length;

  const handleSubmit = () => {
    if (!isComplete) {
      toast({ title: "Incomplete Results", description: "Please fill in all parameter values before submitting.", variant: "destructive" });
      return;
    }
    setSubmitted(true);
    toast({ title: "Result Submitted", description: `${selectedTest?.testType} result for ${selectedTest?.patientName} sent for approval.` });
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 animate-fade-in">
        <div className="w-20 h-20 rounded-full bg-success/15 flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-success" />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold">Result Submitted</h2>
          <p className="text-muted-foreground mt-1">
            {selectedTest?.testType} result for <span className="font-medium">{selectedTest?.patientName}</span> has been sent for approval.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => { setSubmitted(false); setValues({}); setNotes(""); }}>
            Enter Another
          </Button>
          <Button onClick={() => navigate('/scientist/assigned')}>
            Back to Tests
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <h2 className="text-xl font-semibold">Result Entry</h2>
        <p className="text-sm text-muted-foreground">Enter laboratory test values for submission</p>
      </div>

      {/* Test selector */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Select Test</CardTitle>
          <CardDescription>Choose a test to enter results for</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select value={selectedTestId} onValueChange={id => { setSelectedTestId(id); setValues({}); }}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a test" />
            </SelectTrigger>
            <SelectContent>
              {inProgressTests.map(t => (
                <SelectItem key={t.id} value={t.id}>
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{t.patientName}</span>
                    <span className="text-muted-foreground">–</span>
                    <span>{t.testType}</span>
                    {t.priority === 'Urgent' && (
                      <Badge className="bg-destructive/15 text-destructive border-destructive/30 border text-xs ml-1">Urgent</Badge>
                    )}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {selectedTest && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Sample ID', value: selectedTest.sampleId },
                { label: 'Patient', value: selectedTest.patientName },
                { label: 'Test Type', value: selectedTest.testType },
                { label: 'Date', value: selectedTest.date },
              ].map(({ label, value }) => (
                <div key={label} className="bg-muted/40 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-sm font-medium mt-0.5 truncate">{value}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Progress indicator */}
      {selectedTest && (
        <div className="flex items-center gap-4 px-1">
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-sm text-muted-foreground flex-shrink-0">
            {filledCount}/{template.length} filled
          </span>
        </div>
      )}

      {/* Parameters */}
      {selectedTest && (
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-primary" />
                  Result Parameters
                </CardTitle>
                <CardDescription>{selectedTest.testType} – {selectedTest.patientName}</CardDescription>
              </div>
              {selectedTest.priority === 'Urgent' && (
                <Badge className="bg-destructive/15 text-destructive border-destructive/30 border gap-1">
                  <AlertTriangle className="w-3 h-3" />Urgent
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {/* Column headers */}
            <div className="grid grid-cols-12 gap-3 pb-2 border-b border-border text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <div className="col-span-4">Parameter</div>
              <div className="col-span-4">Result Value</div>
              <div className="col-span-2">Unit</div>
              <div className="col-span-2">Reference</div>
            </div>

            <div className="divide-y divide-border">
              {template.map(({ param, unit, refRange }) => {
                const val = values[param] ?? '';
                return (
                  <div key={param} className="grid grid-cols-12 gap-3 py-3 items-center">
                    <div className="col-span-4">
                      <Label className="text-sm font-medium">{param}</Label>
                    </div>
                    <div className="col-span-4">
                      <Input
                        placeholder="Enter value"
                        value={val}
                        onChange={e => setValue(param, e.target.value)}
                        className={`h-9 ${val ? 'border-primary/50 bg-primary/5' : ''}`}
                      />
                    </div>
                    <div className="col-span-2 text-xs text-muted-foreground">{unit || '—'}</div>
                    <div className="col-span-2 text-xs text-muted-foreground">{refRange || '—'}</div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notes & Attachments */}
      {selectedTest && (
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Notes & Attachments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>Clinical Notes / Observations</Label>
              <Textarea
                placeholder="Add any relevant observations, quality control notes, or remarks..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
                rows={3}
              />
            </div>
            <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center gap-2 hover:border-primary/40 hover:bg-primary/5 transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                <Paperclip className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium">Attach files</p>
              <p className="text-xs text-muted-foreground">Images, PDFs, or instrument output (max 10MB)</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Alert for completeness */}
      {selectedTest && !isComplete && filledCount > 0 && (
        <Alert className="border-info/30 bg-info/10">
          <Info className="w-4 h-4 text-info" />
          <AlertDescription className="text-sm">
            {template.length - filledCount} parameter(s) still need values before you can submit.
          </AlertDescription>
        </Alert>
      )}

      {/* Actions */}
      {selectedTest && (
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => navigate('/scientist/assigned')}>
            Back to Tests
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!isComplete}
            className="gap-2"
          >
            <Send className="w-4 h-4" />Submit for Approval
          </Button>
        </div>
      )}

      {inProgressTests.length === 0 && (
        <Card className="shadow-card py-16 flex flex-col items-center justify-center gap-4">
          <CheckCircle className="w-12 h-12 text-success" />
          <div className="text-center">
            <p className="font-semibold">No tests in progress</p>
            <p className="text-sm text-muted-foreground mt-1">Start a test from the Assigned Tests page to enter results.</p>
          </div>
          <Button onClick={() => navigate('/scientist/assigned')}>Go to Assigned Tests</Button>
        </Card>
      )}
    </div>
  );
}
