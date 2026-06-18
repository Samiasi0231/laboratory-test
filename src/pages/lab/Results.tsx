import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/lab/StatusBadge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter
} from "@/components/ui/dialog";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle, CheckCircle, FileText, Download,
  QrCode, ThumbsUp, Send, Eye
} from "lucide-react";
import { results, type Result, type ResultStatus } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

export default function Results() {
  const [activeTab, setActiveTab] = useState("All");
  const [resultList, setResultList] = useState<Result[]>(results);
  const [selected, setSelected] = useState<Result | null>(null);
  const [viewOpen, setViewOpen] = useState(false);
  const { toast } = useToast();

  const tabs: (ResultStatus | 'All')[] = ['All', 'Submitted', 'Approved', 'Released', 'Returned'];

  const filtered = resultList.filter(r =>
    activeTab === 'All' || r.status === activeTab
  );

  const tabCounts = tabs.map(tab => ({
    tab,
    count: tab === 'All' ? resultList.length : resultList.filter(r => r.status === tab).length
  }));

  const approveResult = (id: string) => {
    setResultList(prev => prev.map(r =>
      r.id === id ? { ...r, status: 'Approved' as ResultStatus, approvedBy: 'Dr. Nnenna Okafor', approvedAt: new Date().toLocaleString() } : r
    ));
    setViewOpen(false);
    toast({ title: "Result Approved", description: "Result has been approved and is ready for release." });
  };

  const releaseResult = (id: string) => {
    setResultList(prev => prev.map(r =>
      r.id === id ? { ...r, status: 'Released' as ResultStatus } : r
    ));
    setViewOpen(false);
    toast({ title: "Result Released", description: "Result has been released to the patient." });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold">Results Management</h2>
        <p className="text-sm text-muted-foreground">Review, approve, and release laboratory results</p>
      </div>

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
                  <TableHead className="hidden sm:table-cell">Submitted By</TableHead>
                  <TableHead className="hidden lg:table-cell">Submitted At</TableHead>
                  <TableHead className="hidden sm:table-cell">Abnormal</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">No results found.</TableCell>
                  </TableRow>
                ) : filtered.map((result) => (
                  <TableRow key={result.id} className="hover:bg-muted/20 transition-colors">
                    <TableCell className="pl-6 font-mono text-xs text-muted-foreground">{result.sampleId}</TableCell>
                    <TableCell className="font-medium">{result.patientName}</TableCell>
                    <TableCell className="hidden md:table-cell text-sm">{result.testType}</TableCell>
                    <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{result.submittedBy}</TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{result.submittedAt}</TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {result.isAbnormal ? (
                        <Badge className="bg-destructive/15 text-destructive border-destructive/30 border text-xs gap-1">
                          <AlertTriangle className="w-3 h-3" />Abnormal
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs gap-1 text-success border-success/30">
                          <CheckCircle className="w-3 h-3" />Normal
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell><StatusBadge status={result.status} /></TableCell>
                    <TableCell className="pr-6 text-right">
                      <div className="flex gap-1 justify-end">
                        <Button size="sm" variant="ghost" className="h-7 text-xs gap-1"
                          onClick={() => { setSelected(result); setViewOpen(true); }}>
                          <Eye className="w-3.5 h-3.5" />View
                        </Button>
                        {result.status === 'Submitted' && (
                          <Button size="sm" variant="outline" className="h-7 text-xs gap-1 text-success border-success/30 hover:bg-success/10"
                            onClick={() => approveResult(result.id)}>
                            <ThumbsUp className="w-3.5 h-3.5" />Approve
                          </Button>
                        )}
                        {result.status === 'Approved' && (
                          <Button size="sm" className="h-7 text-xs gap-1"
                            onClick={() => releaseResult(result.id)}>
                            <Send className="w-3.5 h-3.5" />Release
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Result Detail Dialog */}
      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Result Details
            </DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <div><span className="text-muted-foreground">Patient:</span> <span className="font-medium">{selected.patientName}</span></div>
                <div><span className="text-muted-foreground">Test:</span> <span className="font-medium">{selected.testType}</span></div>
                <div><span className="text-muted-foreground">Sample ID:</span> <span className="font-mono text-xs">{selected.sampleId}</span></div>
                <div><span className="text-muted-foreground">Status:</span> <StatusBadge status={selected.status} /></div>
              </div>

              <div className="border border-border rounded-lg overflow-hidden">
                <div className="bg-muted/30 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground grid grid-cols-3">
                  <span>Parameter</span><span className="text-center">Result</span><span className="text-right">Reference</span>
                </div>
                {Object.entries(selected.values).map(([key, value]) => {
                  const ref = selected.referenceRange[key];
                  return (
                    <div key={key} className={`px-4 py-2.5 text-sm grid grid-cols-3 border-t border-border ${selected.isAbnormal ? 'bg-destructive/5' : ''}`}>
                      <span className="text-muted-foreground">{key}</span>
                      <span className={`text-center font-medium ${selected.isAbnormal ? 'text-destructive' : 'text-foreground'}`}>{value}</span>
                      <span className="text-right text-muted-foreground text-xs">{ref}</span>
                    </div>
                  );
                })}
              </div>

              {selected.isAbnormal && (
                <div className="flex items-center gap-2 p-3 bg-destructive/10 rounded-lg text-sm text-destructive">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>Abnormal values detected. Please review carefully before approving.</span>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <QrCode className="w-3.5 h-3.5" />
                <span>QR Verification Code: {selected.sampleId}-QR</span>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Download className="w-3.5 h-3.5" />Download PDF
            </Button>
            {selected?.status === 'Submitted' && (
              <Button size="sm" className="gap-1.5 bg-success hover:bg-success/90 text-success-foreground"
                onClick={() => selected && approveResult(selected.id)}>
                <ThumbsUp className="w-3.5 h-3.5" />Approve Result
              </Button>
            )}
            {selected?.status === 'Approved' && (
              <Button size="sm" className="gap-1.5"
                onClick={() => selected && releaseResult(selected.id)}>
                <Send className="w-3.5 h-3.5" />Release to Patient
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
