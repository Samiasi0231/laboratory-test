import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TestTube, Plus, Clock, CheckCircle, User, Droplets, Beaker } from "lucide-react";
import { patients, staffMembers } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

type SampleStatus = 'Collected' | 'Processing' | 'Completed' | 'Rejected';
type SampleType = 'Blood' | 'Urine' | 'Stool' | 'Swab' | 'Sputum' | 'CSF' | 'Tissue';

interface Sample {
  id: string;
  patientId: string;
  patientName: string;
  sampleType: SampleType;
  testType: string;
  collectedBy: string;
  collectionTime: string;
  status: SampleStatus;
  barcode: string;
  container: string;
  volume?: string;
  notes?: string;
}

const initialSamples: Sample[] = [
  { id: 'SMP-2024-0891', patientId: 'PAT-001', patientName: 'Amara Okonkwo', sampleType: 'Blood', testType: 'Full Blood Count', collectedBy: 'Kemi Adewale', collectionTime: '08:30', status: 'Completed', barcode: 'BC2024-0891', container: 'EDTA Tube' },
  { id: 'SMP-2024-0892', patientId: 'PAT-003', patientName: 'Fatima Bello', sampleType: 'Blood', testType: 'Liver Function Test', collectedBy: 'Kemi Adewale', collectionTime: '09:00', status: 'Processing', barcode: 'BC2024-0892', container: 'Plain Tube', volume: '5mL' },
  { id: 'SMP-2024-0893', patientId: 'PAT-002', patientName: 'Emeka Chukwu', sampleType: 'Blood', testType: 'Malaria Parasite', collectedBy: 'Grace Akpan', collectionTime: '09:30', status: 'Completed', barcode: 'BC2024-0893', container: 'EDTA Tube', volume: '3mL' },
  { id: 'SMP-2024-0894', patientId: 'PAT-004', patientName: 'Tunde Adeyemi', sampleType: 'Urine', testType: 'Urinalysis', collectedBy: 'Kemi Adewale', collectionTime: '10:15', status: 'Collected', barcode: 'BC2024-0894', container: 'Urine Cup', volume: '10mL' },
  { id: 'SMP-2024-0895', patientId: 'PAT-007', patientName: 'Chioma Obi', sampleType: 'Blood', testType: 'HIV Screening', collectedBy: 'Grace Akpan', collectionTime: '10:45', status: 'Collected', barcode: 'BC2024-0895', container: 'Plain Tube' },
  { id: 'SMP-2024-0889', patientId: 'PAT-009', patientName: 'Aisha Mahmoud', sampleType: 'Blood', testType: 'Thyroid Function Test', collectedBy: 'Kemi Adewale', collectionTime: '07:50', status: 'Completed', barcode: 'BC2024-0889', container: 'Serum Separator', volume: '5mL' },
];

const sampleTypeIcon = (type: SampleType) => {
  if (type === 'Blood') return <Droplets className="w-4 h-4 text-destructive" />;
  if (type === 'Urine') return <Beaker className="w-4 h-4 text-warning" />;
  return <TestTube className="w-4 h-4 text-primary" />;
};

const statusConfig: Record<SampleStatus, { class: string; label: string }> = {
  Collected: { class: 'bg-info/15 text-info border-info/30', label: 'Collected' },
  Processing: { class: 'bg-warning/15 text-warning border-warning/30', label: 'Processing' },
  Completed: { class: 'bg-success/15 text-success border-success/30', label: 'Completed' },
  Rejected: { class: 'bg-destructive/15 text-destructive border-destructive/30', label: 'Rejected' },
};

const SAMPLE_TYPES: SampleType[] = ['Blood', 'Urine', 'Stool', 'Swab', 'Sputum', 'CSF', 'Tissue'];
const TEST_TYPES = ['Full Blood Count', 'Liver Function Test', 'Malaria Parasite', 'Urinalysis', 'HIV Screening', 'Blood Glucose', 'Hepatitis B', 'Kidney Function Test', 'Thyroid Function Test', 'Lipid Profile'];
const CONTAINERS = ['EDTA Tube', 'Plain Tube', 'Urine Cup', 'Serum Separator', 'Citrate Tube', 'Swab', 'Sterile Container'];

export default function SampleCollection() {
  const { toast } = useToast();
  const [samples, setSamples] = useState<Sample[]>(initialSamples);
  const [activeTab, setActiveTab] = useState('All');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    patientId: '', sampleType: '', testType: '', container: '', volume: '', notes: ''
  });

  const tabs: (SampleStatus | 'All')[] = ['All', 'Collected', 'Processing', 'Completed'];
  const filtered = samples.filter(s => activeTab === 'All' || s.status === activeTab);
  const tabCounts = tabs.map(t => ({ t, c: t === 'All' ? samples.length : samples.filter(s => s.status === t).length }));

  const updateStatus = (id: string, status: SampleStatus) => {
    setSamples(prev => prev.map(s => s.id === id ? { ...s, status } : s));
    toast({ title: 'Status Updated', description: `Sample ${id} marked as ${status}.` });
  };

  const handleLog = () => {
    if (!form.patientId || !form.sampleType || !form.testType) {
      toast({ title: 'Missing Fields', description: 'Patient, sample type, and test type are required.', variant: 'destructive' });
      return;
    }
    const patient = patients.find(p => p.id === form.patientId);
    const num = samples.length + 896;
    const newSample: Sample = {
      id: `SMP-2024-0${num}`,
      patientId: form.patientId,
      patientName: patient?.name ?? '',
      sampleType: form.sampleType as SampleType,
      testType: form.testType,
      collectedBy: 'Kemi Adewale',
      collectionTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Collected',
      barcode: `BC2024-0${num}`,
      container: form.container,
      volume: form.volume,
      notes: form.notes,
    };
    setSamples([newSample, ...samples]);
    setOpen(false);
    setForm({ patientId: '', sampleType: '', testType: '', container: '', volume: '', notes: '' });
    toast({ title: 'Sample Logged', description: `Sample ${newSample.id} collected from ${newSample.patientName}.` });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Sample Collection</h2>
          <p className="text-sm text-muted-foreground">Track and manage collected specimens</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="w-4 h-4" />Log Sample</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader><DialogTitle>Log New Sample</DialogTitle></DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label>Patient <span className="text-destructive">*</span></Label>
                <Select value={form.patientId} onValueChange={v => setForm(p => ({ ...p, patientId: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select patient" /></SelectTrigger>
                  <SelectContent>
                    {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name} ({p.id})</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Sample Type <span className="text-destructive">*</span></Label>
                  <Select value={form.sampleType} onValueChange={v => setForm(p => ({ ...p, sampleType: v }))}>
                    <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
                    <SelectContent>
                      {SAMPLE_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Container</Label>
                  <Select value={form.container} onValueChange={v => setForm(p => ({ ...p, container: v }))}>
                    <SelectTrigger><SelectValue placeholder="Container" /></SelectTrigger>
                    <SelectContent>
                      {CONTAINERS.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Test Type <span className="text-destructive">*</span></Label>
                <Select value={form.testType} onValueChange={v => setForm(p => ({ ...p, testType: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select test" /></SelectTrigger>
                  <SelectContent>
                    {TEST_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Volume</Label>
                <Input placeholder="e.g. 5mL" value={form.volume} onChange={e => setForm(p => ({ ...p, volume: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Notes</Label>
                <Input placeholder="Any collection notes..." value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={handleLog}>Log Sample</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Collected', value: samples.length, color: 'text-foreground' },
          { label: 'In Process', value: samples.filter(s => s.status === 'Processing').length, color: 'text-warning' },
          { label: 'Completed', value: samples.filter(s => s.status === 'Completed').length, color: 'text-success' },
          { label: 'Pending Dispatch', value: samples.filter(s => s.status === 'Collected').length, color: 'text-info' },
        ].map(s => (
          <Card key={s.label} className="shadow-card p-4">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </Card>
        ))}
      </div>

      {/* Table */}
      <Card className="shadow-card">
        <CardHeader className="pb-2 pt-4 px-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="flex-wrap h-auto gap-1">
              {tabCounts.map(({ t, c }) => (
                <TabsTrigger key={t} value={t} className="gap-2 text-xs">
                  {t} <Badge variant="secondary" className="text-[10px] h-4 px-1.5">{c}</Badge>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="pl-6">Sample ID</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead className="hidden sm:table-cell">Type</TableHead>
                  <TableHead className="hidden md:table-cell">Test</TableHead>
                  <TableHead className="hidden lg:table-cell">Container</TableHead>
                  <TableHead className="hidden md:table-cell">Collected By</TableHead>
                  <TableHead className="hidden sm:table-cell">Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow><TableCell colSpan={9} className="text-center py-12 text-muted-foreground">No samples found.</TableCell></TableRow>
                ) : filtered.map(sample => (
                  <TableRow key={sample.id} className="hover:bg-muted/20 transition-colors">
                    <TableCell className="pl-6">
                      <p className="font-mono text-xs text-primary">{sample.id}</p>
                      <p className="text-xs text-muted-foreground">#{sample.barcode}</p>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <User className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <p className="text-sm font-medium">{sample.patientName}</p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="flex items-center gap-1.5">
                        {sampleTypeIcon(sample.sampleType)}
                        <span className="text-sm">{sample.sampleType}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{sample.testType}</TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{sample.container || '—'}</TableCell>
                    <TableCell className="hidden md:table-cell text-xs text-muted-foreground">{sample.collectedBy}</TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />{sample.collectionTime}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-xs border ${statusConfig[sample.status].class}`}>
                        {statusConfig[sample.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      {sample.status === 'Collected' && (
                        <Button size="sm" className="h-7 text-xs gap-1" onClick={() => updateStatus(sample.id, 'Processing')}>
                          <TestTube className="w-3 h-3" />Process
                        </Button>
                      )}
                      {sample.status === 'Processing' && (
                        <Button size="sm" variant="outline" className="h-7 text-xs gap-1 text-success border-success/30 hover:bg-success/10" onClick={() => updateStatus(sample.id, 'Completed')}>
                          <CheckCircle className="w-3 h-3" />Done
                        </Button>
                      )}
                      {sample.status === 'Completed' && (
                        <span className="text-xs text-muted-foreground">Complete</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
