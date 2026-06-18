import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import {
  Plus, Search, FlaskConical, ChevronDown, ChevronRight,
  Pencil, Trash2, MoreHorizontal, Check, X, Lock,
  ShieldCheck, Eye, PlusCircle, AlertCircle, CheckCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type TestCategory = "Haematology" | "Biochemistry" | "Parasitology" | "Microbiology" | "Serology" | "Endocrinology";

interface TestParam {
  id: string;
  name: string;
  unit: string;
  refMale: string;
  refFemale: string;
  method?: string;
}

interface CatalogTest {
  id: string;
  name: string;
  code: string;
  category: TestCategory;
  amount: number;
  turnaround: string;
  parameters: TestParam[];
  active: boolean;
  isCustom?: boolean; // Added by this lab, not from global catalog
}

// Simulated permission grant for HealthFirst Laboratories (LAB001 - Enterprise)
const labPermissions = {
  canCreate: true,
  canEdit: true,
  canDelete: true,
  allCategories: true,
  allowedCategories: [] as TestCategory[],
};

const categoryColors: Record<TestCategory, string> = {
  Haematology: "bg-red-500/10 text-red-600 border-red-200",
  Biochemistry: "bg-blue-500/10 text-blue-600 border-blue-200",
  Parasitology: "bg-green-500/10 text-green-600 border-green-200",
  Microbiology: "bg-purple-500/10 text-purple-600 border-purple-200",
  Serology: "bg-orange-500/10 text-orange-600 border-orange-200",
  Endocrinology: "bg-pink-500/10 text-pink-600 border-pink-200",
};

const ALL_CATEGORIES: TestCategory[] = ["Haematology", "Biochemistry", "Parasitology", "Microbiology", "Serology", "Endocrinology"];

const initialTests: CatalogTest[] = [
  {
    id: "T001", name: "Full Blood Count", code: "FBC", category: "Haematology", amount: 3500, turnaround: "2 hrs", active: true,
    parameters: [
      { id: "p1", name: "Haemoglobin", unit: "g/dL", refMale: "13.0–18.0", refFemale: "12.0–16.0", method: "Cyanmethaemoglobin" },
      { id: "p2", name: "White Blood Cells", unit: "×10⁹/L", refMale: "4.0–11.0", refFemale: "4.0–11.0" },
      { id: "p3", name: "Red Blood Cells", unit: "×10¹²/L", refMale: "4.2–6.0", refFemale: "3.8–5.2" },
      { id: "p4", name: "Platelets", unit: "×10⁹/L", refMale: "150–400", refFemale: "150–400" },
      { id: "p5", name: "Packed Cell Volume", unit: "%", refMale: "40–54", refFemale: "36–46" },
      { id: "p6", name: "MCV", unit: "fL", refMale: "80–100", refFemale: "80–100" },
      { id: "p7", name: "MCH", unit: "pg", refMale: "27–33", refFemale: "27–33" },
      { id: "p8", name: "MCHC", unit: "g/dL", refMale: "32–36", refFemale: "32–36" },
      { id: "p9", name: "Neutrophils", unit: "%", refMale: "40–75", refFemale: "40–75" },
      { id: "p10", name: "Lymphocytes", unit: "%", refMale: "20–45", refFemale: "20–45" },
    ],
  },
  {
    id: "T002", name: "Erythrocyte Sedimentation Rate", code: "ESR", category: "Haematology", amount: 1500, turnaround: "1 hr", active: true,
    parameters: [{ id: "p1", name: "ESR", unit: "mm/hr", refMale: "0–15", refFemale: "0–20", method: "Westergren" }],
  },
  {
    id: "T003", name: "Blood Group & Genotype", code: "BGG", category: "Haematology", amount: 2500, turnaround: "1 hr", active: true,
    parameters: [
      { id: "p1", name: "Blood Group", unit: "", refMale: "ABO/Rh", refFemale: "ABO/Rh" },
      { id: "p2", name: "Haemoglobin Genotype", unit: "", refMale: "AA/AS/AC/SS", refFemale: "AA/AS/AC/SS" },
    ],
  },
  {
    id: "T004", name: "Liver Function Test", code: "LFT", category: "Biochemistry", amount: 8000, turnaround: "4 hrs", active: true,
    parameters: [
      { id: "p1", name: "Total Bilirubin", unit: "μmol/L", refMale: "5–21", refFemale: "5–21" },
      { id: "p2", name: "ALT (SGPT)", unit: "U/L", refMale: "7–56", refFemale: "7–45" },
      { id: "p3", name: "AST (SGOT)", unit: "U/L", refMale: "10–40", refFemale: "10–40" },
      { id: "p4", name: "ALP", unit: "U/L", refMale: "44–147", refFemale: "44–147" },
      { id: "p5", name: "Total Protein", unit: "g/L", refMale: "60–83", refFemale: "60–83" },
      { id: "p6", name: "Albumin", unit: "g/L", refMale: "35–50", refFemale: "35–50" },
    ],
  },
  {
    id: "T005", name: "Kidney Function Test", code: "KFT", category: "Biochemistry", amount: 7500, turnaround: "4 hrs", active: true,
    parameters: [
      { id: "p1", name: "Urea", unit: "mmol/L", refMale: "2.5–7.8", refFemale: "2.5–7.8" },
      { id: "p2", name: "Creatinine", unit: "μmol/L", refMale: "62–106", refFemale: "44–97" },
      { id: "p3", name: "Sodium", unit: "mEq/L", refMale: "136–145", refFemale: "136–145" },
      { id: "p4", name: "Potassium", unit: "mEq/L", refMale: "3.5–5.0", refFemale: "3.5–5.0" },
      { id: "p5", name: "eGFR", unit: "mL/min/1.73m²", refMale: ">90", refFemale: ">90" },
    ],
  },
  {
    id: "T006", name: "Lipid Profile", code: "LP", category: "Biochemistry", amount: 6500, turnaround: "4 hrs", active: true,
    parameters: [
      { id: "p1", name: "Total Cholesterol", unit: "mmol/L", refMale: "<5.2", refFemale: "<5.2" },
      { id: "p2", name: "HDL Cholesterol", unit: "mmol/L", refMale: ">1.0", refFemale: ">1.3" },
      { id: "p3", name: "LDL Cholesterol", unit: "mmol/L", refMale: "<3.4", refFemale: "<3.4" },
      { id: "p4", name: "Triglycerides", unit: "mmol/L", refMale: "<1.7", refFemale: "<1.7" },
    ],
  },
  {
    id: "T007", name: "Fasting Blood Glucose", code: "FBG", category: "Biochemistry", amount: 2000, turnaround: "1 hr", active: true,
    parameters: [{ id: "p1", name: "Fasting Blood Glucose", unit: "mmol/L", refMale: "3.9–5.6", refFemale: "3.9–5.6" }],
  },
  {
    id: "T008", name: "HbA1c", code: "HBA1C", category: "Biochemistry", amount: 5500, turnaround: "4 hrs", active: true,
    parameters: [{ id: "p1", name: "HbA1c", unit: "%", refMale: "<5.7", refFemale: "<5.7" }],
  },
  {
    id: "T009", name: "Malaria Parasite", code: "MP", category: "Parasitology", amount: 2500, turnaround: "1 hr", active: true,
    parameters: [
      { id: "p1", name: "Malaria Parasite", unit: "", refMale: "Not Seen", refFemale: "Not Seen" },
      { id: "p2", name: "Species", unit: "", refMale: "—", refFemale: "—" },
    ],
  },
  {
    id: "T010", name: "Malaria RDT", code: "MRDT", category: "Parasitology", amount: 2000, turnaround: "30 min", active: true,
    parameters: [{ id: "p1", name: "PfHRP2 Antigen", unit: "", refMale: "Non-Reactive", refFemale: "Non-Reactive" }],
  },
  {
    id: "T011", name: "Urinalysis", code: "UA", category: "Microbiology", amount: 3500, turnaround: "1 hr", active: true,
    parameters: [
      { id: "p1", name: "Appearance", unit: "", refMale: "Clear/Yellow", refFemale: "Clear/Yellow" },
      { id: "p2", name: "pH", unit: "", refMale: "4.6–8.0", refFemale: "4.6–8.0" },
      { id: "p3", name: "Glucose", unit: "", refMale: "Negative", refFemale: "Negative" },
      { id: "p4", name: "Protein", unit: "", refMale: "Negative", refFemale: "Negative" },
    ],
  },
  {
    id: "T012", name: "HIV I & II Screening", code: "HIV", category: "Serology", amount: 4000, turnaround: "1 hr", active: true,
    parameters: [
      { id: "p1", name: "HIV I Antibody", unit: "", refMale: "Non-Reactive", refFemale: "Non-Reactive" },
      { id: "p2", name: "HIV II Antibody", unit: "", refMale: "Non-Reactive", refFemale: "Non-Reactive" },
    ],
  },
  {
    id: "T013", name: "HBsAg", code: "HBSAG", category: "Serology", amount: 3500, turnaround: "1 hr", active: true,
    parameters: [{ id: "p1", name: "HBsAg", unit: "", refMale: "Non-Reactive", refFemale: "Non-Reactive" }],
  },
  {
    id: "T014", name: "Thyroid Function Test", code: "TFT", category: "Endocrinology", amount: 12000, turnaround: "24 hrs", active: true,
    parameters: [
      { id: "p1", name: "TSH", unit: "μIU/mL", refMale: "0.27–4.20", refFemale: "0.27–4.20" },
      { id: "p2", name: "Free T3", unit: "pmol/L", refMale: "3.1–6.8", refFemale: "3.1–6.8" },
      { id: "p3", name: "Free T4", unit: "pmol/L", refMale: "12.0–22.0", refFemale: "12.0–22.0" },
    ],
  },
  {
    id: "T015", name: "Widal Test", code: "WIDAL", category: "Serology", amount: 3000, turnaround: "2 hrs", active: true,
    parameters: [
      { id: "p1", name: "S. typhi O", unit: "titre", refMale: "<1:80", refFemale: "<1:80" },
      { id: "p2", name: "S. typhi H", unit: "titre", refMale: "<1:80", refFemale: "<1:80" },
    ],
  },
];

export default function TestCatalog() {
  const { toast } = useToast();
  const [tests, setTests] = useState<CatalogTest[]>(initialTests);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [showAdd, setShowAdd] = useState(false);
  const [editingTest, setEditingTest] = useState<CatalogTest | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<CatalogTest | null>(null);

  const empty: Omit<CatalogTest, "id"> = { name: "", code: "", category: "Haematology", amount: 0, turnaround: "2 hrs", parameters: [], active: true, isCustom: true };
  const [form, setForm] = useState<Omit<CatalogTest, "id">>(empty);
  const [newParam, setNewParam] = useState({ name: "", unit: "", refMale: "", refFemale: "" });

  const canEdit = (t: CatalogTest) => labPermissions.canEdit && (labPermissions.allCategories || labPermissions.allowedCategories.includes(t.category));
  const canDelete = (t: CatalogTest) => labPermissions.canDelete && (labPermissions.allCategories || labPermissions.allowedCategories.includes(t.category));
  const canCreate = labPermissions.canCreate;

  const filtered = tests.filter(t => {
    const matchCat = catFilter === "All" || t.category === catFilter;
    const matchQ = t.name.toLowerCase().includes(search.toLowerCase()) || t.code.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  const toggleExpand = (id: string) => {
    setExpanded(prev => { const n = new Set(prev); if (n.has(id)) { n.delete(id); } else { n.add(id); } return n; });
  };

  const openAdd = () => { setForm(empty); setShowAdd(true); };
  const openEdit = (t: CatalogTest) => { setForm({ ...t }); setEditingTest(t); };

  const addParam = () => {
    if (!newParam.name) return;
    setForm(prev => ({ ...prev, parameters: [...prev.parameters, { ...newParam, id: `p${Date.now()}` }] }));
    setNewParam({ name: "", unit: "", refMale: "", refFemale: "" });
  };

  const handleSave = () => {
    if (!form.name || !form.code) { toast({ title: "Required fields missing", variant: "destructive" }); return; }
    if (editingTest) {
      setTests(prev => prev.map(t => t.id === editingTest.id ? { ...form, id: t.id } : t));
      toast({ title: "Test updated", description: `${form.name} has been updated.` });
      setEditingTest(null);
    } else {
      setTests(prev => [...prev, { ...form, id: `T${Date.now()}` }]);
      toast({ title: "Test created", description: `${form.name} added to your catalog.` });
      setShowAdd(false);
    }
  };

  const handleDelete = () => {
    if (!deleteConfirm) return;
    setTests(prev => prev.filter(t => t.id !== deleteConfirm.id));
    toast({ title: "Test deleted", description: `${deleteConfirm.name} removed.` });
    setDeleteConfirm(null);
  };

  const permsGranted = [
    labPermissions.canCreate && { label: "Create", color: "text-success" },
    labPermissions.canEdit && { label: "Edit", color: "text-info" },
    labPermissions.canDelete && { label: "Delete", color: "text-destructive" },
  ].filter(Boolean) as { label: string; color: string }[];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold">Test Catalog</h2>
        <p className="text-sm text-muted-foreground">View and manage your laboratory test offering with reference parameters</p>
      </div>

      {/* Permission status banner */}
      <div className={`flex items-start gap-4 p-4 rounded-xl border ${permsGranted.length > 0 ? "bg-success/5 border-success/20" : "bg-warning/5 border-warning/20"}`}>
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${permsGranted.length > 0 ? "bg-success/10" : "bg-warning/10"}`}>
          {permsGranted.length > 0 ? <ShieldCheck className="w-5 h-5 text-success" /> : <Lock className="w-5 h-5 text-warning" />}
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">Your Catalog Permissions</p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {permsGranted.length > 0 ? permsGranted.map(p => (
              <Badge key={p.label} variant="outline" className={`text-xs gap-1 border ${p.color}`}>
                <CheckCircle className="w-3 h-3" />{p.label} Tests
              </Badge>
            )) : (
              <Badge variant="outline" className="text-xs border-warning/30 text-warning gap-1">
                <Eye className="w-3 h-3" />View Only
              </Badge>
            )}
            <Badge variant="outline" className="text-xs border-primary/30 text-primary">
              {labPermissions.allCategories ? "All Categories" : `${labPermissions.allowedCategories.length} Categories`}
            </Badge>
          </div>
          {!labPermissions.canCreate && (
            <p className="text-xs text-muted-foreground mt-1">Contact your Super Admin to enable create/edit access.</p>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="shadow-card p-4">
          <p className="text-2xl font-bold text-primary">{tests.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Total Tests</p>
        </Card>
        <Card className="shadow-card p-4">
          <p className="text-2xl font-bold text-success">{tests.filter(t => t.active).length}</p>
          <p className="text-xs text-muted-foreground mt-1">Active Tests</p>
        </Card>
        <Card className="shadow-card p-4">
          <p className="text-2xl font-bold">{ALL_CATEGORIES.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Categories</p>
        </Card>
        <Card className="shadow-card p-4">
          <p className="text-2xl font-bold text-info">{Math.round(tests.reduce((s, t) => s + t.parameters.length, 0) / tests.length)}</p>
          <p className="text-xs text-muted-foreground mt-1">Avg Parameters</p>
        </Card>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search test name or code..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={catFilter} onValueChange={setCatFilter}>
          <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Categories</SelectItem>
            {ALL_CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        {canCreate && (
          <Button className="gap-2 flex-shrink-0" onClick={openAdd}>
            <Plus className="w-4 h-4" />Add Test
          </Button>
        )}
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2">
        {[{ label: "All", count: tests.length }, ...ALL_CATEGORIES.map(c => ({ label: c, count: tests.filter(t => t.category === c).length }))].map(({ label, count }) => (
          <button key={label} onClick={() => setCatFilter(label)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors flex items-center gap-1.5 ${
              catFilter === label ? "bg-primary text-primary-foreground border-primary" : "bg-muted/30 text-muted-foreground border-border hover:border-primary/40"
            }`}>
            {label} <span className={`text-[10px] ${catFilter === label ? "opacity-70" : "opacity-60"}`}>{count}</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <Card className="shadow-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-8" />
              <TableHead>Test Name</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Amount (₦)</TableHead>
              <TableHead>Parameters</TableHead>
              <TableHead>TAT</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map(test => (
              <>
                <TableRow key={test.id} className="cursor-pointer hover:bg-muted/20" onClick={() => toggleExpand(test.id)}>
                  <TableCell className="py-3">
                    {expanded.has(test.id) ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                  </TableCell>
                  <TableCell className="py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{test.name}</span>
                      {test.isCustom && <Badge className="text-[10px] px-1 bg-accent/15 text-accent border-0">Custom</Badge>}
                    </div>
                  </TableCell>
                  <TableCell className="py-3"><code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">{test.code}</code></TableCell>
                  <TableCell className="py-3">
                    <Badge variant="outline" className={`text-xs border ${categoryColors[test.category]}`}>{test.category}</Badge>
                  </TableCell>
                  <TableCell className="py-3 font-semibold text-sm">₦{test.amount.toLocaleString()}</TableCell>
                  <TableCell className="py-3 text-sm text-muted-foreground">{test.parameters.length} params</TableCell>
                  <TableCell className="py-3 text-sm text-muted-foreground">{test.turnaround}</TableCell>
                  <TableCell className="py-3">
                    <Badge variant="outline" className={`text-xs ${test.active ? "border-success/30 text-success" : "border-muted text-muted-foreground"}`}>
                      {test.active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-3" onClick={e => e.stopPropagation()}>
                    {(canEdit(test) || canDelete(test)) ? (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7"><MoreHorizontal className="w-4 h-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {canEdit(test) && (
                            <DropdownMenuItem className="gap-2" onClick={() => openEdit(test)}><Pencil className="w-3.5 h-3.5" />Edit</DropdownMenuItem>
                          )}
                          {canDelete(test) && (
                            <DropdownMenuItem className="gap-2 text-destructive" onClick={() => setDeleteConfirm(test)}><Trash2 className="w-3.5 h-3.5" />Delete</DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    ) : (
                      <Button variant="ghost" size="icon" className="h-7 w-7 opacity-30 cursor-not-allowed"><Lock className="w-3.5 h-3.5" /></Button>
                    )}
                  </TableCell>
                </TableRow>
                {expanded.has(test.id) && (
                  <TableRow key={`${test.id}-params`} className="bg-muted/10">
                    <TableCell colSpan={9} className="pb-4 pt-2 px-6">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Reference Parameters</p>
                      <div className="border border-border rounded-xl overflow-hidden">
                        <div className="grid grid-cols-5 bg-muted/40 px-3 py-2 text-xs font-semibold text-muted-foreground">
                          <span className="col-span-2">Parameter</span>
                          <span>Unit</span>
                          <span>Male Reference</span>
                          <span>Female Reference</span>
                        </div>
                        <div className="divide-y divide-border">
                          {test.parameters.map(p => (
                            <div key={p.id} className="grid grid-cols-5 px-3 py-2 text-xs hover:bg-muted/10">
                              <span className="col-span-2 font-medium">{p.name}</span>
                              <span className="text-muted-foreground font-mono">{p.unit || "—"}</span>
                              <span className="text-muted-foreground">{p.refMale}</span>
                              <span className="text-muted-foreground">{p.refFemale}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-12 text-muted-foreground text-sm">
                  No tests found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      {/* ── ADD / EDIT DIALOG ── */}
      <Dialog open={showAdd || !!editingTest} onOpenChange={v => { if (!v) { setShowAdd(false); setEditingTest(null); } }}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {editingTest ? <Pencil className="w-4 h-4 text-primary" /> : <Plus className="w-4 h-4 text-primary" />}
              {editingTest ? "Edit Test" : "Add New Test"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Test Name *</Label>
                <Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Full Blood Count" />
              </div>
              <div className="space-y-1.5">
                <Label>Code *</Label>
                <Input value={form.code} onChange={e => setForm(p => ({ ...p, code: e.target.value.toUpperCase() }))} placeholder="e.g. FBC" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select value={form.category} onValueChange={v => setForm(p => ({ ...p, category: v as TestCategory }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {(labPermissions.allCategories ? ALL_CATEGORIES : labPermissions.allowedCategories).map(c => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Amount (₦)</Label>
                <Input type="number" value={form.amount || ""} onChange={e => setForm(p => ({ ...p, amount: Number(e.target.value) }))} placeholder="0" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Turnaround Time</Label>
              <Select value={form.turnaround} onValueChange={v => setForm(p => ({ ...p, turnaround: v }))}>
                <SelectTrigger className="max-w-xs"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["30 min", "1 hr", "2 hrs", "4 hrs", "6 hrs", "24 hrs", "48 hrs", "72 hrs"].map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Separator />
            <p className="text-sm font-semibold">Parameters</p>
            {form.parameters.length > 0 && (
              <div className="space-y-1">
                {form.parameters.map((p, i) => (
                  <div key={p.id} className="flex items-center gap-2 text-xs p-2 bg-muted/30 rounded-lg">
                    <span className="font-medium flex-1 truncate">{p.name}</span>
                    <span className="text-muted-foreground shrink-0">{p.unit || "—"}</span>
                    <span className="text-muted-foreground shrink-0">M:{p.refMale}</span>
                    <span className="text-muted-foreground shrink-0">F:{p.refFemale}</span>
                    <button onClick={() => setForm(prev => ({ ...prev, parameters: prev.parameters.filter((_, j) => j !== i) }))} className="text-destructive hover:opacity-70 flex-shrink-0">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="p-3 bg-muted/20 rounded-xl space-y-3 border border-dashed border-border">
              <p className="text-xs text-muted-foreground font-medium">Add Parameter</p>
              <div className="grid grid-cols-2 gap-2">
                <Input placeholder="Parameter name" className="text-xs h-8" value={newParam.name} onChange={e => setNewParam(p => ({ ...p, name: e.target.value }))} />
                <Input placeholder="Unit (e.g. g/dL)" className="text-xs h-8" value={newParam.unit} onChange={e => setNewParam(p => ({ ...p, unit: e.target.value }))} />
                <Input placeholder="Male range" className="text-xs h-8" value={newParam.refMale} onChange={e => setNewParam(p => ({ ...p, refMale: e.target.value }))} />
                <Input placeholder="Female range" className="text-xs h-8" value={newParam.refFemale} onChange={e => setNewParam(p => ({ ...p, refFemale: e.target.value }))} />
              </div>
              <Button variant="outline" size="sm" className="gap-1.5 text-xs w-full" onClick={addParam}>
                <PlusCircle className="w-3.5 h-3.5" />Add Parameter
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowAdd(false); setEditingTest(null); }}>Cancel</Button>
            <Button onClick={handleSave} className="gap-2">
              <Check className="w-4 h-4" />{editingTest ? "Save Changes" : "Add Test"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── DELETE CONFIRM ── */}
      <Dialog open={!!deleteConfirm} onOpenChange={v => !v && setDeleteConfirm(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle className="text-destructive flex items-center gap-2"><Trash2 className="w-4 h-4" />Delete Test</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">Are you sure you want to delete <span className="font-semibold text-foreground">{deleteConfirm?.name}</span>? This will remove it from your catalog.</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete} className="gap-2"><Trash2 className="w-4 h-4" />Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
