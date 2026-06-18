import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ReceptionSidebar } from "./ReceptionSidebar";
import { ReceptionHeader } from "./ReceptionHeader";

const pageTitles: Record<string, string> = {
  '/reception': 'Dashboard',
  '/reception/register': 'Patient Registration',
  '/reception/appointments': 'Appointments',
  '/reception/billing': 'Billing',
  '/reception/samples': 'Sample Collection',
};

export function ReceptionLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-full bg-background overflow-hidden">
      <ReceptionSidebar collapsed={collapsed} onCollapse={setCollapsed} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <ReceptionHeader onMenuClick={() => setMobileOpen(true)} pageTitle={pageTitles[location.pathname] ?? 'Reception'} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
