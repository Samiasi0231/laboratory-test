import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/lab/StatusBadge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Search, Plus, Mail, Phone, Clock } from "lucide-react";
import { staffMembers, type StaffMember, type StaffRole } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const roleColors: Record<StaffRole, string> = {
  Manager: 'bg-primary/15 text-primary border-primary/30',
  Scientist: 'bg-success/15 text-success border-success/30',
  Receptionist: 'bg-info/15 text-info border-info/30',
  Technician: 'bg-warning/15 text-warning border-warning/30',
};

export default function Staff() {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [staff, setStaff] = useState<StaffMember[]>(staffMembers);
  const { toast } = useToast();

  const [form, setForm] = useState({ name: "", role: "", email: "", phone: "" });

  const filtered = staff.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.role.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    if (!form.name || !form.role) {
      toast({ title: "Validation Error", description: "Name and role are required.", variant: "destructive" });
      return;
    }
    const newStaff: StaffMember = {
      id: `STF-${String(staff.length + 1).padStart(3, '0')}`,
      name: form.name,
      role: form.role as StaffRole,
      email: form.email,
      phone: form.phone,
      status: 'Active',
      lastActive: new Date().toLocaleString(),
      testsProcessed: 0,
    };
    setStaff([...staff, newStaff]);
    setOpen(false);
    setForm({ name: "", role: "", email: "", phone: "" });
    toast({ title: "Staff Added", description: `${newStaff.name} has been added as ${newStaff.role}.` });
  };

  const initials = (name: string) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Staff Management</h2>
          <p className="text-sm text-muted-foreground">
            {staff.filter(s => s.status === 'Active').length} active ·{' '}
            {staff.filter(s => s.status === 'On Leave').length} on leave ·{' '}
            {staff.filter(s => s.status === 'Inactive').length} inactive
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="w-4 h-4" />Add Staff</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader><DialogTitle>Add Staff Member</DialogTitle></DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label>Full Name <span className="text-destructive">*</span></Label>
                <Input placeholder="Full name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Role <span className="text-destructive">*</span></Label>
                <Select value={form.role} onValueChange={v => setForm(p => ({ ...p, role: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Manager">Manager</SelectItem>
                    <SelectItem value="Scientist">Lab Scientist</SelectItem>
                    <SelectItem value="Receptionist">Receptionist</SelectItem>
                    <SelectItem value="Technician">Technician</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Email</Label>
                  <Input type="email" placeholder="email@labos.ng" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                </div>
                <div className="space-y-1.5">
                  <Label>Phone</Label>
                  <Input placeholder="+234..." value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={handleAdd}>Add Staff</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="shadow-card">
        <CardContent className="pt-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by name, role, or email..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      {/* Staff Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((member) => (
          <Card key={member.id} className="shadow-card hover:shadow-elevated transition-all duration-200">
            <CardContent className="pt-5 pb-4">
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12 flex-shrink-0">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold text-sm">
                    {initials(member.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-sm truncate">{member.name}</p>
                      <Badge variant="outline" className={`text-xs mt-1 border ${roleColors[member.role]}`}>
                        {member.role}
                      </Badge>
                    </div>
                    <StatusBadge status={member.status} />
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                    <p className="flex items-center gap-1.5 truncate"><Mail className="w-3.5 h-3.5 flex-shrink-0" />{member.email}</p>
                    <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 flex-shrink-0" />{member.phone}</p>
                    <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 flex-shrink-0" />Last active: {member.lastActive}</p>
                  </div>

                  {member.testsProcessed > 0 && (
                    <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Tests Processed</span>
                      <span className="text-sm font-bold text-primary">{member.testsProcessed}</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="shadow-card py-12 flex items-center justify-center">
          <p className="text-muted-foreground text-sm">No staff members found.</p>
        </Card>
      )}
    </div>
  );
}
