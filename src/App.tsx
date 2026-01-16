import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/layout';
import { CitizenGrievance, AdminDashboard, MapPage, MyGrievances, PolicyInsights } from './pages';
import { LoginPage, SignupPage } from './pages';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { NAV_ITEMS } from './utils/constants';
import { GrievanceProvider, AuthProvider } from './context';
import './styles/globals.css';
import './App.css';

function App() {
  return (
    <Router>
      <GrievanceProvider>
        <AuthProvider>
          <div className="app">
            <Header navItems={NAV_ITEMS} />
            <main className="app-main">
              <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />

                {/* Protected Routes - Role Based */}

                {/* Citizen Only: Grievance Form */}
                <Route path="/" element={
                  <ProtectedRoute allowedRoles={['citizen']}>
                    <CitizenGrievance />
                  </ProtectedRoute>
                } />

                {/* Shared: Map View */}
                <Route path="/map" element={
                  <ProtectedRoute allowedRoles={['citizen', 'admin']}>
                    <MapPage />
                  </ProtectedRoute>
                } />

                {/* Citizen Only: My Grievances */}
                <Route path="/my-grievances" element={
                  <ProtectedRoute allowedRoles={['citizen']}>
                    <MyGrievances />
                  </ProtectedRoute>
                } />

                {/* Admin Only: Dashboard */}
                <Route path="/dashboard" element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } />

                {/* Admin Only: Policy Insights */}
                <Route path="/policy-insights" element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <PolicyInsights />
                  </ProtectedRoute>
                } />

                {/* Catch all */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </AuthProvider>
      </GrievanceProvider>
    </Router>
  );
}

export default App;
