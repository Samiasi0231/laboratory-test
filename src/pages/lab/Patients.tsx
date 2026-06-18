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
import { Search, Plus, Filter, Eye, FlaskConical } from "lucide-react";
import { patients, type Patient } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

export default function Patients() {
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [patientList, setPatientList] = useState<Patient[]>(patients);
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "", phone: "", gender: "", dob: "", address: ""
  });

  const filtered = patientList.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search);
    const matchGender = genderFilter === "All" || p.gender === genderFilter;
    return matchSearch && matchGender;
  });

  const handleRegister = () => {
    if (!form.name || !form.phone || !form.gender) {
      toast({ title: "Validation Error", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    const newPatient: Patient = {
      id: `PAT-${String(patientList.length + 1).padStart(3, '0')}`,
      name: form.name,
      phone: form.phone,
      gender: form.gender as 'Male' | 'Female',
      dob: form.dob,
      address: form.address,
      registeredAt: new Date().toISOString().split('T')[0],
      testsCount: 0,
      status: 'Active',
    };
    setPatientList([newPatient, ...patientList]);
    setOpen(false);
    setForm({ name: "", phone: "", gender: "", dob: "", address: "" });
    toast({ title: "Patient Registered", description: `${newPatient.name} has been registered (${newPatient.id}).` });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Patient Registry</h2>
          <p className="text-sm text-muted-foreground">{patientList.length} patients registered</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />Register Patient
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Register New Patient</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label>Full Name <span className="text-destructive">*</span></Label>
                <Input placeholder="e.g. Amara Okonkwo" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Phone <span className="text-destructive">*</span></Label>
                  <Input placeholder="+234 801..." value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
                </div>
                <div className="space-y-1.5">
                  <Label>Gender <span className="text-destructive">*</span></Label>
                  <Select value={form.gender} onValueChange={v => setForm(p => ({ ...p, gender: v }))}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Date of Birth</Label>
                <Input type="date" value={form.dob} onChange={e => setForm(p => ({ ...p, dob: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Address</Label>
                <Input placeholder="Street, City" value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={handleRegister}>Register Patient</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="shadow-card">
        <CardContent className="pt-4 pb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, ID, or phone..."
                className="pl-9"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <Select value={genderFilter} onValueChange={setGenderFilter}>
              <SelectTrigger className="w-40">
                <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Genders</SelectItem>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="shadow-card">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="pl-6">Patient ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden md:table-cell">Phone</TableHead>
                  <TableHead className="hidden sm:table-cell">Gender</TableHead>
                  <TableHead className="hidden lg:table-cell">Date of Birth</TableHead>
                  <TableHead className="hidden xl:table-cell">Registered</TableHead>
                  <TableHead className="text-center hidden sm:table-cell">Tests</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-12 text-muted-foreground">
                      No patients found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((patient) => (
                    <TableRow key={patient.id} className="hover:bg-muted/20 transition-colors">
                      <TableCell className="pl-6 font-mono text-xs text-muted-foreground">{patient.id}</TableCell>
                      <TableCell className="font-medium">{patient.name}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{patient.phone}</TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge variant="outline" className={patient.gender === 'Female' ? 'border-pink-300 text-pink-600 bg-pink-50' : 'border-blue-300 text-blue-600 bg-blue-50'}>
                          {patient.gender}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{patient.dob}</TableCell>
                      <TableCell className="hidden xl:table-cell text-sm text-muted-foreground">{patient.registeredAt}</TableCell>
                      <TableCell className="text-center hidden sm:table-cell">
                        <span className="inline-flex items-center gap-1 text-sm">
                          <FlaskConical className="w-3.5 h-3.5 text-muted-foreground" />
                          {patient.testsCount}
                        </span>
                      </TableCell>
                      <TableCell><StatusBadge status={patient.status} /></TableCell>
                      <TableCell className="pr-6 text-right">
                        <Button variant="ghost" size="sm" className="h-8 text-xs gap-1.5">
                          <Eye className="w-3.5 h-3.5" />View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
