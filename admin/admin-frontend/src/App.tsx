import { Routes, Route } from 'react-router';
import { AdminLayout } from './components/AdminLayout';
import { Dashboard } from './pages/Dashboard';
import { PendingDrives } from './pages/PendingDrives';
import { Users } from './pages/Users';
import { Ngos } from './pages/Ngos';
import { DriveDetails } from './pages/DriveDetails';
import { NgoDetails } from './pages/NgoDetails';
import { UserDetails } from './pages/UserDetails';
import { Messages } from './pages/Messages';

function App() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="/pending-drives" element={<PendingDrives />} />
        <Route path="/users" element={<Users />} />
        <Route path="/ngos" element={<Ngos />} />
        <Route path="/drives/:id" element={<DriveDetails />} />
        <Route path="/ngos/:id" element={<NgoDetails />} />
        <Route path="/users/:id" element={<UserDetails />} />
        <Route path="/messages" element={<Messages />} />
      </Route>
    </Routes>
  );
}

export default App;