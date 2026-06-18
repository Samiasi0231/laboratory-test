import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ScientistSidebar } from "./ScientistSidebar";
import { ScientistHeader } from "./ScientistHeader";

const pageTitles: Record<string, string> = {
  '/scientist': 'Dashboard',
  '/scientist/assigned': 'Assigned Tests',
  '/scientist/result-entry': 'Result Entry',
  '/scientist/reviews': 'Pending Reviews',
};

export function ScientistLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const pageTitle = pageTitles[location.pathname] ?? 'Scientist Portal';

  return (
    <div className="flex h-full bg-background overflow-hidden">
      <ScientistSidebar
        collapsed={collapsed}
        onCollapse={setCollapsed}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <ScientistHeader onMenuClick={() => setMobileOpen(true)} pageTitle={pageTitle} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
