import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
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
  FaBars,
  FaHome,
  FaInfoCircle,
  FaBook,
  FaGraduationCap,
  FaPhone,
  FaTimes
} from 'react-icons/fa';
import logo from './logo.png';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);
  const [notificationCount] = useState(3);
  const [unreadMessages] = useState(5);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showNavItems, setShowNavItems] = useState(true);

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

  const handleNavItemClick = (item) => {
    switch(item) {
      case 'home':
        navigate('/dashboard');
        break;
      case 'about':
        navigate('/about');
        break;
      case 'info':
        navigate('/information');
        break;
      case 'regulation':
        navigate('/regulation');
        break;
      case 'qcm':
        navigate('/qcm');
        break;
      case 'contact':
        navigate('/contact');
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

          {/* Menu de navigation intégré avec les titres */}
          {showNavItems && (
            <div className="integrated-nav-menu">
              <button 
                className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}
                onClick={() => handleNavItemClick('home')}
              >
                <FaHome className="nav-icon" />
                <span className="nav-text">Accueil</span>
              </button>
              <button 
                className={`nav-item ${location.pathname === '/about' ? 'active' : ''}`}
                onClick={() => handleNavItemClick('about')}
              >
                <FaInfoCircle className="nav-icon" />
                <span className="nav-text">À propos</span>
              </button>
              <button 
                className={`nav-item ${location.pathname === '/information' ? 'active' : ''}`}
                onClick={() => handleNavItemClick('info')}
              >
                <FaBook className="nav-icon" />
                <span className="nav-text">Informations</span>
              </button>
              <button 
                className={`nav-item ${location.pathname === '/regulation' ? 'active' : ''}`}
                onClick={() => handleNavItemClick('regulation')}
              >
                <FaInfoCircle className="nav-icon" />
                <span className="nav-text">Réglementation</span>
              </button>
              <button 
                className={`nav-item ${location.pathname === '/qcm' ? 'active' : ''}`}
                onClick={() => handleNavItemClick('qcm')}
              >
                <FaGraduationCap className="nav-icon" />
                <span className="nav-text">QCM</span>
              </button>
              <button 
                className={`nav-item ${location.pathname === '/contact' ? 'active' : ''}`}
                onClick={() => handleNavItemClick('contact')}
              >
                <FaPhone className="nav-icon" />
                <span className="nav-text">Contact</span>
              </button>
            </div>
          )}

          {/* Menu hamburger pour mobile */}
          <button 
            className="mobile-menu-toggle"
            onClick={toggleMobileMenu}
          >
            {showMobileMenu ? <FaTimes /> : <FaBars />}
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

export default Navbar;  