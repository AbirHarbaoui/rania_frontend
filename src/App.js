import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './auth/Login';
import Register from './auth/Register';
import Dashboard from './Dashboard/Dashboard';
import DashboardAdmin from './Admin/DashboardAdmin';
import Profile from './Dashboard/Profile';
import ProfileAdmin from './Admin/ProfileAdmin';
import Navbar from './Dashboard/Navbar';
import NavbarAdmin from './Admin/NavbarAdmin';
import Informations from './Dashboard/Informations';
import Reglementation from './Dashboard/Reglementation';
import Qcm from './Dashboard/Qcm';
import Propos from './Dashboard/Propos';
import Contact from './Dashboard/Contact';
import './App.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
function App() {
  // Fonction pour vérifier si l'utilisateur est connecté
  const isAuthenticated = () => {
    return localStorage.getItem('user') !== null;
  };

  // Fonction pour vérifier si l'utilisateur est administrateur
  const isAdmin = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return user && user.role === 'administrateur';
  };

  // Composant de route protégée
  const ProtectedRoute = ({ children, adminOnly = false }) => {
    if (!isAuthenticated()) {
      return <Navigate to="/login" replace />;
    }
    
    if (adminOnly && !isAdmin()) {
      return <Navigate to="/dashboard" replace />;
    }
    
    return children;
  };

  // Composant de route publique (redirige si déjà connecté)
  const PublicRoute = ({ children }) => {
    if (isAuthenticated()) {
      const user = JSON.parse(localStorage.getItem('user'));
      return user.role === 'administrateur' 
        ? <Navigate to="/admin-dashboard" replace /> 
        : <Navigate to="/dashboard" replace />;
    }
    return children;
  };

  // Composant de layout avec navbar pour utilisateurs normaux
  const UserLayout = ({ children }) => (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
    </div>
  );

  // Composant de layout avec navbar pour administrateurs
  const AdminLayout = ({ children }) => (
    <div className="app-layout">
      <NavbarAdmin />
      <main className="main-content">
        {children}
      </main>
    </div>
  );

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Route par défaut - redirige selon l'état de connexion */}
          <Route path="/" element={
            isAuthenticated() ? (
              isAdmin() 
                ? <Navigate to="/admin-dashboard" replace /> 
                : <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          {/* Routes publiques (login/register) */}
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          
          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />
          
          {/* Routes pour le tableau de bord utilisateur (protégées) */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <UserLayout>
                <Dashboard />
              </UserLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/profile" element={
            <ProtectedRoute>
              <UserLayout>
                <Profile />
              </UserLayout>
            </ProtectedRoute>
          } />
          
          {/* Nouvelles pages pour les utilisateurs normaux */}
          <Route path="/information" element={
            <ProtectedRoute>
              <UserLayout>
                <Informations />
              </UserLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/regulation" element={
            <ProtectedRoute>
              <UserLayout>
                <Reglementation />
              </UserLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/qcm" element={
            <ProtectedRoute>
              <UserLayout>
                <Qcm />
              </UserLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/about" element={
            <ProtectedRoute>
              <UserLayout>
                <Propos />
              </UserLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/contact" element={
            <ProtectedRoute>
              <UserLayout>
                <Contact />
              </UserLayout>
            </ProtectedRoute>
          } />
          
          {/* Routes pour le tableau de bord administrateur (protégées et admin seulement) */}
          <Route path="/admin-dashboard" element={
            <ProtectedRoute adminOnly={true}>
              <AdminLayout>
                <DashboardAdmin />
              </AdminLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/admin-profile" element={
            <ProtectedRoute adminOnly={true}>
              <AdminLayout>
                <ProfileAdmin />
              </AdminLayout>
            </ProtectedRoute>
          } />

          {/* Route de fallback pour les pages non trouvées */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;