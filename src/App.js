

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './Context/AppContext';

// Component Imports
import HomePage from './Components/HomePage';
import LandingPage from './Components/LandingPage';
import UserManagement from './Components/UserManagement';
import ServiceBooking from './Components/ServiceBooking';
import ServiceCenterManagement from './Components/ServiceCenterManagement';
import InvoiceBilling from './Components/InvoiceBilling';
import VehicleManagement from './Components/VehicleManagement'; // Placeholder or full component
import UserLogin from './Components/UserLogin';
import AdminLogin from './Components/AdminLogin';
import Register from './Components/Register';
import ForgotPassword from './Components/ForgotPassword';
import Dashboard from './Components/Dashboard/Dashboard';
import AdminDashboardPanel from './Components/AdminDashboardPanel/AdminDashboardPanel';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LandingPage />} />
          {/* <Route path="/user-login" element={<UserManagement />} />
          <Route path="/admin-login" element={<UserManagement />} /> */}
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* Authenticated Routes */}
          <Route path="/register" element={<Register />} />
          <Route path="/book-service" element={<ServiceBooking />} />
          <Route path="/manage-centers" element={<ServiceCenterManagement />} />
          <Route path="/billing" element={<InvoiceBilling />} />
          <Route path="/vehicles" element={<VehicleManagement />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admindashboardpanel" element={<AdminDashboardPanel />} />
          <Route path="/forgotPassword" element={<ForgotPassword />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
