import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AddClient from "../pages/Clients/AddClient";
import ClientList from "../pages/Clients/ClientList";
import Dashboard from "../pages/Dashboard/Dashboard";
import ProjectList from "../pages/Projects/ProjectList";
import AddProject from "../pages/Projects/AddProject";
import ProjectDetails from "../pages/Projects/ProjectDetails";
import UserList from "../pages/Users/UserList";
import AddUser from "../pages/Users/AddUser";
import UserDetails from "../pages/Users/UserDetails";
import CreateDeliverable from "../pages/Deliverables/CreateDeliverable";
import DeliverableList from "../pages/Deliverables/DeliverableList";
import Notifications from "../pages/Notifications/Notifications";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/clients" element={<ClientList />} />
        <Route path="/clients/add" element={<AddClient />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/users/add" element={<AddUser />} />
        <Route path="/users/:userId" element={<UserDetails />} />
        <Route path="/projects" element={<ProjectList />} />
        <Route path="/projects/add" element={<AddProject />} />
        <Route path="/projects/:projectId" element={<ProjectDetails />} />
        <Route path="/deliverables/create" element={<CreateDeliverable />} />
        <Route path="/deliverables" element={<DeliverableList />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
