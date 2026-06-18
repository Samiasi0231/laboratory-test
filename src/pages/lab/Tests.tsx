import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/lab/StatusBadge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, AlertTriangle, CheckCircle } from "lucide-react";
import { tests, patients, staffMembers, type Test, type TestStatus } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const TEST_TYPES = ['Full Blood Count', 'Liver Function Test', 'Malaria Parasite', 'Urinalysis', 'HIV Screening', 'Blood Glucose', 'Hepatitis B', 'Kidney Function Test', 'Thyroid Function Test', 'Lipid Profile'];

export default function Tests() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [open, setOpen] = useState(false);
  const [testList, setTestList] = useState<Test[]>(tests);
  const { toast } = useToast();

  const [form, setForm] = useState({
    patientId: "", testType: "", priority: "Normal", assignedTo: ""
  });

  const tabs: (TestStatus | 'All')[] = ['All', 'Pending', 'In Progress', 'Completed', 'Approved'];

  const filtered = testList.filter(t => {
    const matchSearch = t.patientName.toLowerCase().includes(search.toLowerCase()) ||
      t.sampleId.toLowerCase().includes(search.toLowerCase()) ||
      t.testType.toLowerCase().includes(search.toLowerCase());
    const matchTab = activeTab === 'All' || t.status === activeTab;
    return matchSearch && matchTab;
  });

  const handleAssign = () => {
    if (!form.patientId || !form.testType) {
      toast({ title: "Validation Error", description: "Please select a patient and test type.", variant: "destructive" });
      return;
    }
    const patient = patients.find(p => p.id === form.patientId);
    const num = testList.length + 1;
    const newTest: Test = {
      id: `TST-${String(num).padStart(3, '0')}`,
      sampleId: `SMP-2024-0${890 + num}`,
      patientId: form.patientId,
      patientName: patient?.name ?? '',
      testType: form.testType,
      status: 'Pending',
      assignedTo: form.assignedTo || 'Unassigned',
      date: new Date().toISOString().split('T')[0],
      priority: form.priority as 'Normal' | 'Urgent',
    };
    setTestList([newTest, ...testList]);
    setOpen(false);
    setForm({ patientId: "", testType: "", priority: "Normal", assignedTo: "" });
    toast({ title: "Test Assigned", description: `${newTest.testType} assigned for ${newTest.patientName}.` });
  };

  const updateStatus = (id: string, status: TestStatus) => {
    setTestList(prev => prev.map(t => t.id === id ? { ...t, status } : t));
    toast({ title: "Status Updated", description: `Test status changed to ${status}.` });
  };

  const tabCounts = tabs.map(tab => ({
    tab,
    count: tab === 'All' ? testList.length : testList.filter(t => t.status === tab).length
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Laboratory Tests</h2>
          <p className="text-sm text-muted-foreground">{testList.length} total tests</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="w-4 h-4" />Assign Test</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader><DialogTitle>Assign New Test</DialogTitle></DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label>Patient <span className="text-destructive">*</span></Label>
                <Select value={form.patientId} onValueChange={v => setForm(p => ({ ...p, patientId: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select patient" /></SelectTrigger>
                  <SelectContent>
                    {patients.map(p => (
                      <SelectItem key={p.id} value={p.id}>{p.name} ({p.id})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Test Type <span className="text-destructive">*</span></Label>
                <Select value={form.testType} onValueChange={v => setForm(p => ({ ...p, testType: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select test" /></SelectTrigger>
                  <SelectContent>
                    {TEST_TYPES.map(t => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Priority</Label>
                  <Select value={form.priority} onValueChange={v => setForm(p => ({ ...p, priority: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Normal">Normal</SelectItem>
                      <SelectItem value="Urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Assign To</Label>
                  <Select value={form.assignedTo} onValueChange={v => setForm(p => ({ ...p, assignedTo: v }))}>
                    <SelectTrigger><SelectValue placeholder="Assign" /></SelectTrigger>
                    <SelectContent>
                      {staffMembers.filter(s => s.role === 'Scientist' || s.role === 'Technician').map(s => (
                        <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={handleAssign}>Assign Test</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="shadow-card">
        <CardContent className="pt-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by patient name, sample ID, or test type..."
              className="pl-9"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader className="pb-2 pt-4 px-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="flex-wrap h-auto gap-1">
              {tabCounts.map(({ tab, count }) => (
                <TabsTrigger key={tab} value={tab} className="gap-2 text-xs">
                  {tab}
                  <Badge variant="secondary" className="text-[10px] h-4 px-1.5 min-w-[20px]">{count}</Badge>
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
                  <TableHead className="hidden md:table-cell">Test Type</TableHead>
                  <TableHead className="hidden sm:table-cell">Priority</TableHead>
                  <TableHead className="hidden lg:table-cell">Assigned To</TableHead>
                  <TableHead className="hidden xl:table-cell">Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">No tests found.</TableCell>
                  </TableRow>
                ) : filtered.map((test) => (
                  <TableRow key={test.id} className="hover:bg-muted/20 transition-colors">
                    <TableCell className="pl-6 font-mono text-xs text-muted-foreground">{test.sampleId}</TableCell>
                    <TableCell className="font-medium">{test.patientName}</TableCell>
                    <TableCell className="hidden md:table-cell text-sm">{test.testType}</TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {test.priority === 'Urgent' ? (
                        <Badge className="bg-destructive/15 text-destructive border-destructive/30 border text-xs gap-1">
                          <AlertTriangle className="w-3 h-3" />Urgent
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs gap-1 text-muted-foreground">
                          <CheckCircle className="w-3 h-3" />Normal
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{test.assignedTo}</TableCell>
                    <TableCell className="hidden xl:table-cell text-sm text-muted-foreground">{test.date}</TableCell>
                    <TableCell><StatusBadge status={test.status} /></TableCell>
                    <TableCell className="pr-6 text-right">
                      {test.status === 'Pending' && (
                        <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => updateStatus(test.id, 'In Progress')}>Start</Button>
                      )}
                      {test.status === 'In Progress' && (
                        <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => updateStatus(test.id, 'Completed')}>Complete</Button>
                      )}
                      {(test.status === 'Completed' || test.status === 'Approved') && (
                        <Button size="sm" variant="ghost" className="h-7 text-xs">View</Button>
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
