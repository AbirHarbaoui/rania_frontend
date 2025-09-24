import React from 'react';
import fond from './login.png'; // image utilisée comme fond de l'entête

const Propos = () => {
  return (
    <div className="propos-page">
      {/* --- En-tête avec image de fond --- */}
      <div 
        className="page-header"
        style={{ backgroundImage: `url(${fond})` }}
      >
        <div className="header-overlay">
          <h1>À propos de HYGIENEPLUS</h1>
          <p>Découvrez notre mission, notre vision et nos valeurs</p>
        </div>
      </div>

      {/* --- Contenu principal --- */}
      <div className="about-content">
        
        {/* Mission */}
        <div className="about-section">
          <h2>Notre Mission</h2>
          <p>
            HYGIENEPLUS a pour mission de promouvoir les bonnes pratiques d'hygiène 
            et de sécurité alimentaire à travers des formations accessibles et adaptées
            aux besoins des professionnels et des étudiants.
          </p>
        </div>

        {/* Vision */}
        <div className="about-section">
          <h2>Notre Vision</h2>
          <p>
            Devenir la référence en matière de formation et d'information sur 
            l'hygiène et la sécurité dans le secteur alimentaire, en inspirant confiance
            et en contribuant à un avenir plus sûr pour tous.
          </p>
        </div>

        {/* Équipe */}
        <div className="about-section">
          <h2>Notre Équipe</h2>
          <p>
            Nous sommes une équipe de professionnels passionnés par l'hygiène et la sécurité, 
            composée de formateurs expérimentés, d’experts en santé publique et de spécialistes
            en pédagogie. Ensemble, nous nous engageons à vous accompagner vers la réussite.
          </p>
        </div>

        {/* Valeurs */}
        <div className="about-section">
          <h2>Nos Valeurs</h2>
          <ul>
            <li><strong>Excellence :</strong> garantir des formations de haute qualité.</li>
            <li><strong>Innovation :</strong> intégrer les nouvelles technologies pour mieux apprendre.</li>
            <li><strong>Accessibilité :</strong> rendre l'hygiène et la sécurité compréhensibles par tous.</li>
            <li><strong>Engagement :</strong> contribuer à la protection de la santé publique.</li>
          </ul>
        </div>

        {/* Services */}
        <div className="about-section">
          <h2>Nos Services</h2>
          <p>
            HYGIENEPLUS propose une gamme de formations, ateliers pratiques et ressources pédagogiques,
            adaptés aux étudiants, professionnels de santé et acteurs du secteur alimentaire.
          </p>
        </div>

        {/* Engagement */}
        <div className="about-section">
          <h2>Notre Engagement</h2>
          <p>
            Nous croyons qu’une meilleure connaissance des règles d’hygiène peut sauver des vies.
            Notre engagement est d’apporter une expertise fiable et accessible pour protéger les individus
            et améliorer les pratiques dans tous les environnements.
          </p>
        </div>
      </div>

      {/* --- Footer --- */}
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
                <li><a href="#mission">Notre Mission</a></li>
                <li><a href="#vision">Notre Vision</a></li>
                <li><a href="#services">Nos Services</a></li>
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

export default Propos;
