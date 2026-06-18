import { Bell, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

interface ScientistHeaderProps {
  onMenuClick: () => void;
  pageTitle: string;
}

const alerts = [
  { id: 1, text: 'Urgent: Fatima Bello – LFT assigned to you', time: '10m ago', unread: true },
  { id: 2, text: 'Result returned for review: Aisha Mahmoud – TFT', time: '1h ago', unread: true },
  { id: 3, text: 'New sample received: SMP-2024-0896', time: '2h ago', unread: false },
];

export function ScientistHeader({ onMenuClick, pageTitle }: ScientistHeaderProps) {
  const unread = alerts.filter(a => a.unread).length;

  return (
    <header className="h-16 border-b border-border bg-card flex items-center gap-4 px-4 md:px-6 flex-shrink-0">
      <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuClick}>
        <Menu className="w-5 h-5" />
      </Button>

      <div className="flex-1">
        <h1 className="text-lg font-semibold text-foreground">{pageTitle}</h1>
      </div>

      <div className="hidden md:flex relative w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search samples, patients..." className="pl-9 h-9 bg-muted/50 border-0 text-sm" />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            {unread > 0 && (
              <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-[10px] flex items-center justify-center bg-destructive text-destructive-foreground border-0">
                {unread}
              </Badge>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80">
          <DropdownMenuLabel>Notifications</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {alerts.map(a => (
            <DropdownMenuItem key={a.id} className="flex flex-col items-start gap-1 py-3 cursor-pointer">
              <div className="flex items-start gap-2 w-full">
                {a.unread && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />}
                <span className={`text-sm leading-snug ${a.unread ? 'font-medium' : 'text-muted-foreground'}`}>{a.text}</span>
              </div>
              <span className="text-xs text-muted-foreground ml-4">{a.time}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="gap-2 pl-2 pr-3 h-9">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">CN</AvatarFallback>
            </Avatar>
            <span className="hidden md:inline text-sm font-medium">Dr. C. Nwosu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel>Lab Scientist</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive">Sign Out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
