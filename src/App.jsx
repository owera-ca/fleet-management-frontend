import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Trips from './pages/Trips';
import Cheques from './pages/Cheques';
import Expenses from './pages/Expenses';
import Payroll from './pages/Payroll';
import DamageReport from './pages/DamageReport';
import Maintenance from './pages/Maintenance';
import GasStations from './pages/GasStations';
import Tasks from './pages/Tasks';
import Messages from './pages/Messages';
import Documents from './pages/Documents';
import ManageDrivers from './pages/ManageDrivers';
import Videos from './pages/Videos';
import Settings from './pages/Settings';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  return children;
};

const App = () => {
  return (
    <Routes>
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route path="/" element={
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      }>
        <Route index element={<Dashboard />} />
        {/* Placeholder routes for others we haven't built yet */}
        <Route path="trips" element={<Trips />} />
        <Route path="cheques" element={<Cheques />} />
        <Route path="expenses" element={<Expenses />} />
        <Route path="payroll" element={<Payroll />} />
        <Route path="damage-report" element={<DamageReport />} />
        <Route path="maintenance" element={<Maintenance />} />
        <Route path="gas-stations" element={<GasStations />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="manage-drivers" element={<ManageDrivers />} />
        <Route path="messages" element={<Messages />} />
        <Route path="documents" element={<Documents />} />
        <Route path="videos" element={<Videos />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
