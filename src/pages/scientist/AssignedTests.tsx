import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/lab/StatusBadge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import {
  AlertTriangle, Search, FlaskConical, Play, CheckCircle, Zap, CalendarClock
} from "lucide-react";
import { tests, type Test, type TestStatus } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

export default function AssignedTests() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [testList, setTestList] = useState<Test[]>(
    tests.filter(t => t.assignedTo === 'Dr. Chidi Nwosu' || t.assignedTo === 'Unassigned')
  );

  const tabs: (TestStatus | 'All')[] = ['All', 'Pending', 'In Progress', 'Completed'];

  const filtered = testList.filter(t => {
    const matchSearch =
      t.patientName.toLowerCase().includes(search.toLowerCase()) ||
      t.sampleId.toLowerCase().includes(search.toLowerCase()) ||
      t.testType.toLowerCase().includes(search.toLowerCase());
    const matchTab = activeTab === 'All' || t.status === activeTab;
    return matchSearch && matchTab;
  });

  const updateStatus = (id: string, status: TestStatus) => {
    setTestList(prev => prev.map(t => t.id === id ? { ...t, status } : t));
    const label = status === 'In Progress' ? 'started' : 'marked as completed';
    toast({ title: `Test ${label}`, description: `Test status updated to ${status}.` });
  };

  const tabCounts = tabs.map(tab => ({
    tab,
    count: tab === 'All' ? testList.length : testList.filter(t => t.status === tab).length
  }));

  const urgent = testList.filter(t => t.priority === 'Urgent' && t.status !== 'Completed' && t.status !== 'Approved');

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold">Assigned Tests</h2>
        <p className="text-sm text-muted-foreground">{testList.length} tests assigned to you</p>
      </div>

      {/* Urgent banner */}
      {urgent.length > 0 && (
        <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-xl">
          <div className="w-9 h-9 rounded-full bg-destructive/15 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-destructive" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-destructive">
              {urgent.length} URGENT test{urgent.length > 1 ? 's' : ''} need immediate attention
            </p>
            <p className="text-xs text-destructive/80 mt-0.5">
              {urgent.map(t => `${t.patientName} – ${t.testType}`).join(' · ')}
            </p>
          </div>
        </div>
      )}

      {/* Search */}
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

      {/* Tabs + Table */}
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
                  <TableHead className="hidden lg:table-cell">Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">No tests found.</TableCell>
                  </TableRow>
                ) : filtered.map((test) => (
                  <TableRow
                    key={test.id}
                    className={`hover:bg-muted/20 transition-colors ${test.priority === 'Urgent' ? 'border-l-2 border-l-destructive' : ''}`}
                  >
                    <TableCell className="pl-6">
                      <div>
                        <p className="font-mono text-xs text-muted-foreground">{test.sampleId}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{test.id}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-primary">
                            {test.patientName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </span>
                        </div>
                        <p className="text-sm font-medium">{test.patientName}</p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm">{test.testType}</TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {test.priority === 'Urgent' ? (
                        <Badge className="bg-destructive/15 text-destructive border-destructive/30 border text-xs gap-1">
                          <Zap className="w-3 h-3" />Urgent
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs text-muted-foreground gap-1">
                          <CheckCircle className="w-3 h-3" />Normal
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarClock className="w-3.5 h-3.5" />{test.date}
                      </span>
                    </TableCell>
                    <TableCell><StatusBadge status={test.status} /></TableCell>
                    <TableCell className="pr-6 text-right">
                      {test.status === 'Pending' && (
                        <Button
                          size="sm"
                          className="h-7 text-xs gap-1.5"
                          onClick={() => updateStatus(test.id, 'In Progress')}
                        >
                          <Play className="w-3 h-3" />Start
                        </Button>
                      )}
                      {test.status === 'In Progress' && (
                        <Button
                          size="sm"
                          className="h-7 text-xs gap-1.5 bg-success hover:bg-success/90 text-success-foreground"
                          onClick={() => navigate('/scientist/result-entry', { state: { test } })}
                        >
                          <FlaskConical className="w-3 h-3" />Enter Result
                        </Button>
                      )}
                      {test.status === 'Completed' && (
                        <Button size="sm" variant="ghost" className="h-7 text-xs text-muted-foreground">
                          Submitted
                        </Button>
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
