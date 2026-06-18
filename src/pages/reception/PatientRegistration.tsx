import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, UserPlus, Search, User, Phone, MapPin, Calendar } from "lucide-react";
import { patients } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

type Step = 1 | 2 | 3;

export default function PatientRegistration() {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>(1);
  const [search, setSearch] = useState('');
  const [patientId, setPatientId] = useState('');
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', altPhone: '',
    gender: '', dob: '', bloodGroup: '', maritalStatus: '',
    address: '', city: '', state: '', email: '',
    emergencyContact: '', emergencyPhone: '', relationship: '',
    referredBy: '', notes: ''
  });

  const existing = patients.filter(p =>
    search.length > 1 && (
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search) ||
      p.id.toLowerCase().includes(search.toLowerCase())
    )
  );

  const f = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [key]: e.target.value }));

  const handleSubmit = () => {
    if (!form.firstName || !form.lastName || !form.phone || !form.gender) {
      toast({ title: "Missing Fields", description: "First name, last name, phone, and gender are required.", variant: "destructive" });
      return;
    }
    const newId = `PAT-${String(patients.length + 1).padStart(3, '0')}`;
    setPatientId(newId);
    setStep(3);
    toast({ title: "Patient Registered", description: `${form.firstName} ${form.lastName} registered as ${newId}.` });
  };

  if (step === 3) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 animate-fade-in max-w-sm mx-auto text-center">
        <div className="w-20 h-20 rounded-full bg-success/15 flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-success" />
        </div>
        <div>
          <h2 className="text-xl font-bold">Registration Successful</h2>
          <p className="text-muted-foreground mt-2">
            <span className="font-semibold text-foreground">{form.firstName} {form.lastName}</span> has been registered.
          </p>
        </div>
        <Card className="w-full shadow-card text-left">
          <CardContent className="pt-5 space-y-3">
            {[
              { label: 'Patient ID', value: patientId, mono: true },
              { label: 'Full Name', value: `${form.firstName} ${form.lastName}` },
              { label: 'Phone', value: form.phone },
              { label: 'Gender', value: form.gender },
              { label: 'Date of Birth', value: form.dob || 'Not provided' },
            ].map(item => (
              <div key={item.label} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{item.label}</span>
                <span className={`font-medium ${item.mono ? 'font-mono text-primary' : ''}`}>{item.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <div className="flex gap-3 w-full">
          <Button variant="outline" className="flex-1" onClick={() => { setStep(1); setForm({ firstName: '', lastName: '', phone: '', altPhone: '', gender: '', dob: '', bloodGroup: '', maritalStatus: '', address: '', city: '', state: '', email: '', emergencyContact: '', emergencyPhone: '', relationship: '', referredBy: '', notes: '' }); }}>
            Register Another
          </Button>
          <Button className="flex-1">Print Card</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Patient Registration</h2>
          <p className="text-sm text-muted-foreground">Register a new patient or find an existing one</p>
        </div>
        <div className="flex items-center gap-2">
          {([1, 2] as Step[]).map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>{s}</div>
              {s < 2 && <div className={`w-10 h-0.5 ${step > s ? 'bg-primary' : 'bg-border'}`} />}
            </div>
          ))}
        </div>
      </div>

      {/* Search existing */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Search className="w-4 h-4 text-muted-foreground" />Search Existing Patient
          </CardTitle>
          <CardDescription>Check if the patient is already registered before creating a new record</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by name, phone, or patient ID..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          {existing.length > 0 && (
            <div className="border border-border rounded-lg divide-y divide-border">
              {existing.map(p => (
                <div key={p.id} className="flex items-center gap-3 p-3 hover:bg-muted/30 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-primary">{p.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.id} · {p.phone} · {p.gender}</p>
                  </div>
                  <Badge variant="outline" className="text-xs text-success border-success/30">Existing</Badge>
                  <Button size="sm" variant="ghost" className="h-7 text-xs">Select</Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {step === 1 && (
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />Step 1 – Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>First Name <span className="text-destructive">*</span></Label>
                <Input placeholder="First name" value={form.firstName} onChange={f('firstName')} />
              </div>
              <div className="space-y-1.5">
                <Label>Last Name <span className="text-destructive">*</span></Label>
                <Input placeholder="Last name" value={form.lastName} onChange={f('lastName')} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Phone Number <span className="text-destructive">*</span></Label>
                <Input placeholder="+234 801 234 5678" value={form.phone} onChange={f('phone')} />
              </div>
              <div className="space-y-1.5">
                <Label>Alternate Phone</Label>
                <Input placeholder="Optional" value={form.altPhone} onChange={f('altPhone')} />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-1.5 col-span-2 md:col-span-1">
                <Label>Gender <span className="text-destructive">*</span></Label>
                <Select value={form.gender} onValueChange={v => setForm(p => ({ ...p, gender: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Date of Birth</Label>
                <Input type="date" value={form.dob} onChange={f('dob')} />
              </div>
              <div className="space-y-1.5">
                <Label>Blood Group</Label>
                <Select value={form.bloodGroup} onValueChange={v => setForm(p => ({ ...p, bloodGroup: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(g => (
                      <SelectItem key={g} value={g}>{g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Marital Status</Label>
                <Select value={form.maritalStatus} onValueChange={v => setForm(p => ({ ...p, maritalStatus: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {['Single', 'Married', 'Divorced', 'Widowed'].map(s => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Email Address</Label>
              <Input type="email" placeholder="patient@email.com" value={form.email} onChange={f('email')} />
            </div>
            <Separator />
            <p className="text-sm font-semibold text-muted-foreground flex items-center gap-2"><MapPin className="w-4 h-4" />Address</p>
            <div className="space-y-1.5">
              <Label>Street Address</Label>
              <Input placeholder="House number, street" value={form.address} onChange={f('address')} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>City</Label>
                <Input placeholder="City" value={form.city} onChange={f('city')} />
              </div>
              <div className="space-y-1.5">
                <Label>State</Label>
                <Select value={form.state} onValueChange={v => setForm(p => ({ ...p, state: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select state" /></SelectTrigger>
                  <SelectContent>
                    {['Lagos', 'Abuja', 'Rivers', 'Kano', 'Oyo', 'Enugu', 'Kaduna', 'Ogun', 'Imo', 'Anambra'].map(s => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end">
              <Button onClick={() => setStep(2)} className="gap-2">Continue to Step 2</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />Step 2 – Emergency Contact & Notes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Emergency Contact Name</Label>
                <Input placeholder="Full name" value={form.emergencyContact} onChange={f('emergencyContact')} />
              </div>
              <div className="space-y-1.5">
                <Label>Emergency Phone</Label>
                <Input placeholder="+234..." value={form.emergencyPhone} onChange={f('emergencyPhone')} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Relationship</Label>
                <Select value={form.relationship} onValueChange={v => setForm(p => ({ ...p, relationship: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {['Spouse', 'Parent', 'Sibling', 'Child', 'Friend', 'Other'].map(r => (
                      <SelectItem key={r} value={r}>{r}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Referred By</Label>
                <Input placeholder="Doctor name or hospital" value={form.referredBy} onChange={f('referredBy')} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Additional Notes</Label>
              <Textarea placeholder="Any relevant medical history, allergies, or notes..." value={form.notes} onChange={f('notes')} rows={3} />
            </div>
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={handleSubmit} className="gap-2">
                <UserPlus className="w-4 h-4" />Complete Registration
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
