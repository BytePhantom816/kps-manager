import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import HeadDashboard from './pages/HeadDashboard';
import HeadClasses from './pages/head/HeadClasses';
import ClassDetail from './pages/head/ClassDetail';
import HeadStaff from './pages/head/HeadStaff';
import Monitoring from './pages/Monitoring';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
};

// Redirect based on role
const DashboardRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  if (user.role === 'HEAD') return <Navigate to="/head" />;
  if (user.role === 'ADMIN') return <Navigate to="/admin" />;
  if (user.role === 'CLASS_TEACHER') return <Navigate to="/teacher" />;
  if (user.role === 'ROAMING_TEACHER') return <Navigate to="/teacher" />;

  return <div>Unknown Role</div>;
};
function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route element={<Layout />}>
              <Route path="/" element={<DashboardRedirect />} />

              {/* Head Routes */}
              <Route path="/head" element={<ProtectedRoute allowedRoles={['HEAD']}><HeadDashboard /></ProtectedRoute>} />
              <Route path="/head/classes" element={<ProtectedRoute allowedRoles={['HEAD']}><HeadClasses /></ProtectedRoute>} />
              <Route path="/head/class/:id" element={<ProtectedRoute allowedRoles={['HEAD']}><ClassDetail /></ProtectedRoute>} />
              <Route path="/head/staff" element={<ProtectedRoute allowedRoles={['HEAD']}><HeadStaff /></ProtectedRoute>} />

              {/* Admin Routes */}
              <Route path="/admin/" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/class/:id" element={<ProtectedRoute allowedRoles={['ADMIN']}><ClassDetail /></ProtectedRoute>} />

              {/* Teacher Routes */}
              <Route path="/teacher" element={<ProtectedRoute allowedRoles={['CLASS_TEACHER', 'ROAMING_TEACHER']}><TeacherDashboard /></ProtectedRoute>} />
              <Route path="/teacher/security-check" element={<ProtectedRoute allowedRoles={['CLASS_TEACHER', 'ROAMING_TEACHER']}><TeacherDashboard /></ProtectedRoute>} />
              {/* Shared Monitoring Route */}
              <Route path="/monitoring" element={<ProtectedRoute allowedRoles={['HEAD', 'ADMIN', 'CLASS_TEACHER', 'ROAMING_TEACHER']}><Monitoring /></ProtectedRoute>} />
            </Route>

            {/* Legacy Redirect */}
            <Route path="/roaming/*" element={<Navigate to="/teacher" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
