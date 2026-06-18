import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { BusinessRoute } from './BusinessRoute';
import { AppLayout } from '../components/layout/AppLayout';

import { Landing } from '../pages/Landing';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { Pricing } from '../pages/Pricing';
import { NotFound } from '../pages/NotFound';

import { Dashboard } from '../pages/Dashboard';
import { Devices } from '../pages/Devices';
import { DeviceDetail } from '../pages/DeviceDetail';
import { Alerts } from '../pages/Alerts';
import { Settings } from '../pages/Settings';

import { Sections } from '../pages/Sections';
import { SectionEditor } from '../pages/SectionEditor';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/pricing" element={<Pricing />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/devices" element={<Devices />} />
            <Route path="/devices/:id" element={<DeviceDetail />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/settings" element={<Settings />} />

            <Route element={<BusinessRoute />}>
              <Route path="/sections" element={<Sections />} />
              <Route path="/sections/new" element={<SectionEditor />} />
              <Route path="/sections/:id" element={<SectionEditor />} />
            </Route>
          </Route>
        </Route>

        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
