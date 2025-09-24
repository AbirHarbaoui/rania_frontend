import React from 'react';
import { useNavigate } from 'react-router-dom';
import homeImage from './home.png'; // Importation de l'image
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  
  // Récupérer les informations de l'utilisateur depuis le localStorage
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    // Supprimer les données utilisateur et rediriger vers login
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Rediriger vers login si l'utilisateur n'est pas connecté
  if (!user) {
    navigate('/login', { replace: true });
    return null;
  }

  const handleActionClick = (action) => {
    switch(action) {
      case 'informations':
        navigate('/profile');
        break;
      case 'reglementation':
        // Naviguer vers la page de réglementation
        console.log("Réglementation cliqué");
        break;
      case 'qcm':
        // Naviguer vers la page QCM
        console.log("QCM cliqué");
        break;
      default:
        break;
    }
  };

  return (
    <div className="dashboard-home">

      {/* Section Hero */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h2 className="hero-title">Bienvenue sur HYGIENEPLUS</h2>
            <p className="hero-subtitle">
              Votre plateforme complète pour la gestion de l'hygiène hospitalière et la formation du personnel
            </p>
            <p className="welcome-text">
              Bonjour, <strong>{user.prenom} {user.nom}</strong> ! 
              Vous êtes connecté en tant que: <span className="user-role">{user.role}</span>
            </p>
          </div>
          <div className="hero-image">
            <img src={homeImage} alt="Illustration hygiène hospitalière" />
          </div>
        </div>
      </section>

      {/* Section À propos */}
      <section className="about-section">
        <div className="container">
          <h2 className="section-title">À propos de nous</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                HYGIENEPLUS est une plateforme innovante dédiée à l'amélioration continue 
                des pratiques d'hygiène dans le milieu hospitalier. Notre mission est de 
                fournir des outils modernes et efficaces pour la formation, le suivi et 
                la conformité aux normes d'hygiène les plus strictes.
              </p>
              <p>
                Nous nous engageons à soutenir les professionnels de santé dans leur 
                quotidien en offrant des solutions adaptées à leurs besoins spécifiques.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-item">
                <h3>500+</h3>
                <p>Utilisateurs actifs</p>
              </div>
              <div className="stat-item">
                <h3>98%</h3>
                <p>Satisfaction</p>
              </div>
              <div className="stat-item">
                <h3>24/7</h3>
                <p>Support disponible</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Services */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Nos Services</h2>
          <div className="services-grid">
            <div className="service-card" onClick={() => handleActionClick('informations')}>
              <div className="service-icon">👤</div>
              <h3>Gestion des Informations</h3>
              <p>Consultez et modifiez vos informations personnelles en toute sécurité</p>
              <button className="service-btn">Accéder</button>
            </div>

            <div className="service-card" onClick={() => handleActionClick('reglementation')}>
              <div className="service-icon">📋</div>
              <h3>Réglementation</h3>
              <p>Accédez à l'ensemble des règles et procédures d'hygiène hospitalière</p>
              <button className="service-btn">Explorer</button>
            </div>

            <div className="service-card" onClick={() => handleActionClick('qcm')}>
              <div className="service-icon">🎯</div>
              <h3>QCM d'Évaluation</h3>
              <p>Testez et améliorez vos connaissances grâce à nos questionnaires</p>
              <button className="service-btn">Commencer</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>HYGIENEPLUS</h4>
              <p>Votre partenaire pour l'excellence en hygiène hospitalière</p>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <p>Email: contact@hygieneplus.com</p>
              <p>Téléphone: +33 1 23 45 67 89</p>
            </div>
            <div className="footer-section">
              <h4>Liens rapides</h4>
              <ul>
                <li><a href="#about">À propos</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 HYGIENEPLUS. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;