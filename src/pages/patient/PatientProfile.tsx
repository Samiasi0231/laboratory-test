import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import {
  User, Phone, MapPin, Heart, Shield, Bell,
  Lock, Save, Camera, CheckCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PatientProfile() {
  const { toast } = useToast();
  const [profile, setProfile] = useState({
    firstName: "Amara", lastName: "Okonkwo", phone: "+234 801 234 5678",
    altPhone: "", email: "amara.okonkwo@gmail.com", gender: "Female",
    dob: "1990-08-14", bloodGroup: "O+", maritalStatus: "Married",
    address: "12 Adeola Odeku Street", city: "Victoria Island", state: "Lagos",
    emergencyContact: "Chidi Okonkwo", emergencyPhone: "+234 802 345 6789", relationship: "Spouse",
    referredBy: "Dr. Bello Adeyemi",
  });

  const [notifSettings, setNotifSettings] = useState({
    resultEmail: true, resultSMS: true, resultWhatsApp: false,
    appointmentEmail: true, appointmentSMS: true,
    promotionalEmail: false,
  });

  const p = (key: keyof typeof profile) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setProfile(prev => ({ ...prev, [key]: e.target.value }));

  const tgl = (key: keyof typeof notifSettings) =>
    setNotifSettings(prev => ({ ...prev, [key]: !prev[key] }));

  const save = (section: string) => toast({ title: `${section} updated`, description: "Your profile has been saved." });

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h2 className="text-xl font-semibold">My Profile</h2>
        <p className="text-sm text-muted-foreground">Manage your personal information and preferences</p>
      </div>

      {/* Avatar card */}
      <Card className="shadow-card">
        <CardContent className="pt-5 pb-5">
          <div className="flex items-center gap-5">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">AO</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="icon" className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-card border-2 shadow-sm">
                <Camera className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div>
              <h3 className="text-xl font-bold">{profile.firstName} {profile.lastName}</h3>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <Badge variant="outline" className="text-xs font-mono text-primary border-primary/30">PAT-001</Badge>
                <Badge variant="outline" className="text-xs">{profile.bloodGroup}</Badge>
                <Badge variant="outline" className="text-xs border-success/30 text-success bg-success/5">
                  <CheckCircle className="w-3 h-3 mr-1" />Verified
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Member since January 2023 · HealthFirst Laboratories</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="personal">
        <TabsList className="flex-wrap h-auto gap-1">
          <TabsTrigger value="personal" className="gap-2 text-xs"><User className="w-3.5 h-3.5" />Personal Info</TabsTrigger>
          <TabsTrigger value="medical" className="gap-2 text-xs"><Heart className="w-3.5 h-3.5" />Medical Info</TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2 text-xs"><Bell className="w-3.5 h-3.5" />Notifications</TabsTrigger>
          <TabsTrigger value="security" className="gap-2 text-xs"><Lock className="w-3.5 h-3.5" />Security</TabsTrigger>
        </TabsList>

        {/* Personal info */}
        <TabsContent value="personal" className="mt-4 space-y-4">
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>First Name</Label>
                  <Input value={profile.firstName} onChange={p("firstName")} />
                </div>
                <div className="space-y-1.5">
                  <Label>Last Name</Label>
                  <Input value={profile.lastName} onChange={p("lastName")} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Phone Number</Label>
                  <Input value={profile.phone} onChange={p("phone")} />
                </div>
                <div className="space-y-1.5">
                  <Label>Alternate Phone</Label>
                  <Input value={profile.altPhone} onChange={p("altPhone")} placeholder="Optional" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Email Address</Label>
                <Input type="email" value={profile.email} onChange={p("email")} />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label>Gender</Label>
                  <Select value={profile.gender} onValueChange={v => setProfile(prev => ({ ...prev, gender: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Male">Male</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Date of Birth</Label>
                  <Input type="date" value={profile.dob} onChange={p("dob")} />
                </div>
                <div className="space-y-1.5">
                  <Label>Marital Status</Label>
                  <Select value={profile.maritalStatus} onValueChange={v => setProfile(prev => ({ ...prev, maritalStatus: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["Single", "Married", "Divorced", "Widowed"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Separator />
              <p className="text-sm font-semibold text-muted-foreground flex items-center gap-2"><MapPin className="w-4 h-4" />Address</p>
              <Input placeholder="Street address" value={profile.address} onChange={p("address")} />
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="City" value={profile.city} onChange={p("city")} />
                <Select value={profile.state} onValueChange={v => setProfile(prev => ({ ...prev, state: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Lagos", "FCT", "Rivers", "Kano", "Oyo", "Enugu"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          <Button className="gap-2" onClick={() => save("Personal info")}><Save className="w-4 h-4" />Save Changes</Button>
        </TabsContent>

        {/* Medical info */}
        <TabsContent value="medical" className="mt-4 space-y-4">
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Heart className="w-4 h-4 text-primary" />Medical Information
              </CardTitle>
              <CardDescription>This information helps labs provide better care</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Blood Group</Label>
                  <Select value={profile.bloodGroup} onValueChange={v => setProfile(prev => ({ ...prev, bloodGroup: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Referred By</Label>
                  <Input value={profile.referredBy} onChange={p("referredBy")} />
                </div>
              </div>
              <Separator />
              <p className="text-sm font-semibold text-muted-foreground flex items-center gap-2"><Phone className="w-4 h-4" />Emergency Contact</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Contact Name</Label>
                  <Input value={profile.emergencyContact} onChange={p("emergencyContact")} />
                </div>
                <div className="space-y-1.5">
                  <Label>Phone</Label>
                  <Input value={profile.emergencyPhone} onChange={p("emergencyPhone")} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Relationship</Label>
                <Select value={profile.relationship} onValueChange={v => setProfile(prev => ({ ...prev, relationship: v }))}>
                  <SelectTrigger className="max-w-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Spouse", "Parent", "Sibling", "Child", "Friend", "Other"].map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          <Button className="gap-2" onClick={() => save("Medical info")}><Save className="w-4 h-4" />Save Changes</Button>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="mt-4 space-y-4">
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary" />Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Test Results</p>
              {[
                { key: "resultEmail" as const, label: "Email notification", desc: "Get emailed when results are ready" },
                { key: "resultSMS" as const, label: "SMS notification", desc: "Get a text message when results are ready" },
                { key: "resultWhatsApp" as const, label: "WhatsApp notification", desc: "Get a WhatsApp message when results are ready" },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between py-1">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch checked={notifSettings[item.key]} onCheckedChange={() => tgl(item.key)} />
                </div>
              ))}
              <Separator />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Appointments</p>
              {[
                { key: "appointmentEmail" as const, label: "Email reminders", desc: "Receive appointment confirmation and reminders" },
                { key: "appointmentSMS" as const, label: "SMS reminders", desc: "Receive SMS reminders 24 hours before" },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between py-1">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch checked={notifSettings[item.key]} onCheckedChange={() => tgl(item.key)} />
                </div>
              ))}
              <Separator />
              <div className="flex items-center justify-between py-1">
                <div>
                  <p className="text-sm font-medium">Promotional emails</p>
                  <p className="text-xs text-muted-foreground">Health tips and lab offers</p>
                </div>
                <Switch checked={notifSettings.promotionalEmail} onCheckedChange={() => tgl("promotionalEmail")} />
              </div>
            </CardContent>
          </Card>
          <Button className="gap-2" onClick={() => save("Notification preferences")}><Save className="w-4 h-4" />Save Preferences</Button>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="mt-4 space-y-4">
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />Change Password
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>Current Password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-1.5">
                <Label>New Password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-1.5">
                <Label>Confirm New Password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="p-3 bg-muted/30 rounded-lg space-y-1.5 text-xs text-muted-foreground">
                <p className="font-medium text-foreground">Password requirements:</p>
                <p>• Minimum 8 characters</p>
                <p>• At least one uppercase letter</p>
                <p>• At least one number or symbol</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />Two-Factor Authentication
              </CardTitle>
              <CardDescription>Add an extra layer of security to your account</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Enable 2FA via SMS</p>
                  <p className="text-xs text-muted-foreground">Receive a code on {profile.phone}</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
          <Button className="gap-2" onClick={() => save("Security settings")}><Save className="w-4 h-4" />Update Password</Button>
        </TabsContent>
      </Tabs>
    </div>
  );
}
