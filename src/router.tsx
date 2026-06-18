import { Navigate } from "react-router-dom";

import { AdminLayout } from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Labs from "./pages/admin/Labs";
import Subscriptions from "./pages/admin/Subscriptions";
import AllUsers from "./pages/admin/AllUsers";
import Reports from "./pages/admin/Reports";
import ApiManagement from "./pages/admin/ApiManagement";
import SystemSettings from "./pages/admin/SystemSettings";

import { LabLayout } from "./components/lab/LabLayout";
import LabDashboard from "./pages/lab/LabDashboard";
import Patients from "./pages/lab/Patients";
import Tests from "./pages/lab/Tests";
import Results from "./pages/lab/Results";
import Doctors from "./pages/lab/Doctors";
import Inventory from "./pages/lab/Inventory";
import Finance from "./pages/lab/Finance";
import Staff from "./pages/lab/Staff";
import Branches from "./pages/lab/Branches";
import Settings from "./pages/lab/Settings";

import TestCatalog from "./pages/lab/TestCatalog";

import { ScientistLayout } from "./components/scientist/ScientistLayout";
import ScientistDashboard from "./pages/scientist/ScientistDashboard";
import AssignedTests from "./pages/scientist/AssignedTests";
import ResultEntry from "./pages/scientist/ResultEntry";
import PendingReviews from "./pages/scientist/PendingReviews";

import { ReceptionLayout } from "./components/reception/ReceptionLayout";
import ReceptionDashboard from "./pages/reception/ReceptionDashboard";
import PatientRegistration from "./pages/reception/PatientRegistration";
import Appointments from "./pages/reception/Appointments";
import Billing from "./pages/reception/Billing";
import SampleCollection from "./pages/reception/SampleCollection";

import { PatientLayout } from "./components/patient/PatientLayout";
import PatientDashboard from "./pages/patient/PatientDashboard";
import MyResults from "./pages/patient/MyResults";
import HealthHistory from "./pages/patient/HealthHistory";
import MyAppointments from "./pages/patient/MyAppointments";
import PatientProfile from "./pages/patient/PatientProfile";

import TestPermissions from "./pages/admin/TestPermissions";

import NotFound from "./pages/NotFound";

export const routers = [
  { path: "/", element: <Navigate to="/lab" replace /> },
  {
    path: "/lab",
    element: <LabLayout />,
    children: [
      { index: true, element: <LabDashboard /> },
      { path: "patients", element: <Patients /> },
      { path: "tests", element: <Tests /> },
      { path: "results", element: <Results /> },
      { path: "doctors", element: <Doctors /> },
      { path: "inventory", element: <Inventory /> },
      { path: "finance", element: <Finance /> },
      { path: "staff", element: <Staff /> },
      { path: "branches", element: <Branches /> },
      { path: "settings", element: <Settings /> },
      { path: "test-catalog", element: <TestCatalog /> },
    ],
  },
  {
    path: "/scientist",
    element: <ScientistLayout />,
    children: [
      { index: true, element: <ScientistDashboard /> },
      { path: "assigned", element: <AssignedTests /> },
      { path: "result-entry", element: <ResultEntry /> },
      { path: "reviews", element: <PendingReviews /> },
    ],
  },
  {
    path: "/reception",
    element: <ReceptionLayout />,
    children: [
      { index: true, element: <ReceptionDashboard /> },
      { path: "register", element: <PatientRegistration /> },
      { path: "appointments", element: <Appointments /> },
      { path: "billing", element: <Billing /> },
      { path: "samples", element: <SampleCollection /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "labs", element: <Labs /> },
      { path: "subscriptions", element: <Subscriptions /> },
      { path: "users", element: <AllUsers /> },
      { path: "reports", element: <Reports /> },
      { path: "api", element: <ApiManagement /> },
      { path: "settings", element: <SystemSettings /> },
      { path: "test-permissions", element: <TestPermissions /> },
    ],
  },
  {
    path: "/patient",
    element: <PatientLayout />,
    children: [
      { index: true, element: <PatientDashboard /> },
      { path: "results", element: <MyResults /> },
      { path: "history", element: <HealthHistory /> },
      { path: "appointments", element: <MyAppointments /> },
      { path: "profile", element: <PatientProfile /> },
    ],
  },
  { path: "*", name: "404", element: <NotFound /> },
];

declare global {
  interface Window { __routers__: typeof routers; }
}
window.__routers__ = routers;
