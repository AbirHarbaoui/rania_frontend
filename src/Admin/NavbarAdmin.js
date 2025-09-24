import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaUser, 
  FaSignOutAlt, 
  FaBell, 
  FaSun, 
  FaMoon,
  FaCalendarAlt,
  FaUsers,
  FaEnvelope,
  FaCog,
  FaBars
} from 'react-icons/fa';
import logo from './logo.png'; // Import du logo
import './NavbarAdmin.css';

const NavbarAdmin = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [notificationCount] = useState(3);
  const [unreadMessages] = useState(5);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    // Récupérer les données utilisateur depuis le localStorage
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      setUserData(user);
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    try {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      navigate('/login');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  const handleQuickAction = (action) => {
    switch(action) {
      case 'calendar':
        navigate('/calendar');
        break;
      case 'users':
        navigate('/users');
        break;
      case 'messages':
        navigate('/messages');
        break;
      case 'settings':
        navigate('/settings');
        break;
      default:
        break;
    }
  };

  const confirmLogout = () => {
    setShowLogoutModal(true);
  };

  const cancelLogout = () => {
    setShowLogoutModal(false);
  };

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  if (loading) {
    return <div className="navbar-loading">Chargement...</div>;
  }

  return (
    <>
      <nav className={`navbar ${darkMode ? 'dark-mode' : ''}`}>
        <div className="navbar-left">
          {/* Logo et nom de l'application */}
          <div className="app-brand" onClick={() => navigate('/dashboard')}>
            <img src={logo} alt="HYGIENEPLUS Logo" className="navbar-logo" />
            <h2>HYGIENEPLUS</h2>
          </div>

          {/* Menu hamburger pour mobile */}
          <button 
            className="mobile-menu-toggle"
            onClick={toggleMobileMenu}
          >
            <FaBars />
          </button>
        </div>

        <div className={`navbar-right ${showMobileMenu ? 'mobile-menu-open' : ''}`}>
          {/* Section informations utilisateur */}
          <div className="user-info-container">
            {userData && (
              <>
                <div className="user-text-info">
                  <div className="user-name">
                    {userData.prenom} {userData.nom}
                  </div>
                  <div className="user-role">
                    {userData.role?.charAt(0).toUpperCase() + userData.role?.slice(1)}
                  </div>
                </div>
                {userData.photo && (
                  <img 
                    src={userData.photo} 
                    alt="Photo de profil" 
                    className="user-photo"
                  />
                )}
              </>
            )}
          </div>

          {/* Actions rapides */}
          <div>
            <button 
              className="quick-action-btn"
              onClick={() => handleQuickAction('calendar')}
              title="Calendrier"
            >
              <FaCalendarAlt className="icon" />
            </button>
            <button 
              className="quick-action-btn"
              onClick={() => handleQuickAction('users')}
              title="Utilisateurs"
            >
              <FaUsers className="icon" />
            </button>
            <button 
              className="quick-action-btn"
              onClick={() => handleQuickAction('messages')}
              title="Messages"
            >
              <FaEnvelope className="icon" />
              {unreadMessages > 0 && (
                <span className="notification-badge">{unreadMessages}</span>
              )}
            </button>
            <button 
              className="quick-action-btn"
              onClick={() => handleQuickAction('settings')}
              title="Paramètres"
            >
              <FaCog className="icon" />
            </button>
          </div>

          {/* Notifications */}
          <button 
            className="notification-btn"
            onClick={() => navigate('/notifications')}
            title="Notifications"
          >
            <FaBell className="icon" />
            {notificationCount > 0 && (
              <span className="notification-badge">{notificationCount}</span>
            )}
          </button>

          {/* Changement de thème */}
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Passer en mode clair' : 'Passer en mode sombre'}
          >
            {darkMode ? <FaSun className="icon" /> : <FaMoon className="icon" />}
          </button>

          {/* Section utilisateur */}
          <div className="user-actions">
            <button 
              className="profile-button"
              onClick={() => navigate('/profile')}
              title="Profil"
            >
              <FaUser className="icon" />
            </button>
            
            <button 
              className="logout-button"
              onClick={confirmLogout}
              title="Déconnexion"
            >
              <FaSignOutAlt className="icon" />
            </button>
          </div>
        </div>
      </nav>

      {/* Modal de confirmation de déconnexion */}
      {showLogoutModal && (
        <div className="modal-overlay">
          <div className="logout-modal">
            <div className="modal-header">
              <h3>Confirmer la déconnexion</h3>
            </div>
            <div className="modal-body">
              <p>Êtes-vous sûr de vouloir vous déconnecter ?</p>
            </div>
            <div className="modal-footer">
              <button 
                className="modal-btn modal-btn-cancel"
                onClick={cancelLogout}
              >
                Annuler
              </button>
              <button 
                className="modal-btn modal-btn-confirm"
                onClick={handleLogout}
              >
                Se déconnecter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavbarAdmin;