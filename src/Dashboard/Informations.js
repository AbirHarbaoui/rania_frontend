import React from 'react';
import './Informations.css';
import fond from './login.png';
import presentationPdf from './Clinical.pdf'; // Converti en PDF

const Informations = () => {
  return (
    <div className="informations-page">
      <div 
        className="page-header"
        style={{ backgroundImage: `url(${fond})` }}
      >
        <div className="header-overlay">
          <h1>Informations</h1>
          <p>Découvrez les dernières actualités, conseils et ressources utiles</p>
        </div>
      </div>
      
      <div className="pdf-viewer-container">
        <div className="pdf-viewer">
          <iframe 
            src={presentationPdf}
            width="100%" 
            height="600px"
            title="Présentation Déchets Hospitaliers"
            className="pdf-frame"
          >
            <p>Votre navigateur ne supporte pas l'affichage des PDF. 
              <a href={presentationPdf}>Télécharger la présentation</a>
            </p>
          </iframe>
        </div>
      </div>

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
                <li><a href="#resources">Ressources</a></li>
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

export default Informations;