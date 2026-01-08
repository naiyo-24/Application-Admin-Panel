
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './store/AppContext';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Counsellors } from './pages/Counsellors';
import { Teachers } from './pages/Teachers';
import { Students } from './pages/Students';
import { Enquiries } from './pages/Enquiries';
import { Classrooms } from './pages/Classrooms';
import { FinancePayouts } from './pages/FinancePayouts';
import { FinanceFees } from './pages/FinanceFees';
import { Courses } from './pages/Courses';
import { Notifications } from './pages/Notifications';
import { Settings } from './pages/Settings';
import { DashboardLayout } from './layouts/DashboardLayout';
import { FleetLayout } from './layouts/FleetLayout';
import { AcademicLayout } from './layouts/AcademicLayout';
import { FinanceLayout } from './layouts/FinanceLayout';
import { HomeLayout } from './layouts/HomeLayout';
import { SystemLayout } from './layouts/SystemLayout';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useApp();
  if (!state.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <DashboardLayout>{children}</DashboardLayout>;
};

const AppRoutes: React.FC = () => {
  const { state } = useApp();
  return (
    <Routes>
      <Route path="/login" element={state.isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
      
      <Route path="/" element={<ProtectedRoute><HomeLayout><Dashboard /></HomeLayout></ProtectedRoute>} />
      
      {/* Fleet Management Module */}
      <Route path="/counsellors" element={<ProtectedRoute><FleetLayout><Counsellors /></FleetLayout></ProtectedRoute>} />
      <Route path="/teachers" element={<ProtectedRoute><FleetLayout><Teachers /></FleetLayout></ProtectedRoute>} />
      <Route path="/students" element={<ProtectedRoute><FleetLayout><Students /></FleetLayout></ProtectedRoute>} />

      {/* Academic Operations Module */}
      <Route path="/enquiries" element={<ProtectedRoute><AcademicLayout><Enquiries /></AcademicLayout></ProtectedRoute>} />
      <Route path="/classrooms" element={<ProtectedRoute><AcademicLayout><Classrooms /></AcademicLayout></ProtectedRoute>} />
      <Route path="/courses" element={<ProtectedRoute><AcademicLayout><Courses /></AcademicLayout></ProtectedRoute>} />

      {/* Finance Module */}
      <Route path="/finance/payouts" element={<ProtectedRoute><FinanceLayout><FinancePayouts /></FinanceLayout></ProtectedRoute>} />
      <Route path="/finance/fees" element={<ProtectedRoute><FinanceLayout><FinanceFees /></FinanceLayout></ProtectedRoute>} />
      
      {/* System Pages */}
      <Route path="/notifications" element={<ProtectedRoute><SystemLayout><Notifications /></SystemLayout></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><SystemLayout><Settings /></SystemLayout></ProtectedRoute>} />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
};

export default App;
