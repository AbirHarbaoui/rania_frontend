import React from 'react';
import './Reglementation.css';
import fond from './login.png';

const Reglementation = () => {
  return (
    <div className="reglementation-page">
      {/* En-tête avec image de fond */}
      <div 
        className="page-header"
        style={{ backgroundImage: `url(${fond})` }}
      >
        <div className="header-overlay">
          <h1>Réglementation Tunisienne sur la Gestion des Déchets Hospitaliers</h1>
          <p>Cadre légal et procédures en vigueur</p>
        </div>
      </div>
      
      <div className="reglementation-content">
        <div className="pdf-section">
          <h2>Introduction</h2>
          <p>La gestion des déchets issus des activités de soins constitue un enjeu majeur de santé publique et de protection de l'environnement en Tunisie. Les textes législatifs et réglementaires visent à encadrer la production, le tri, le transport, le stockage, le traitement et l'élimination des déchets hospitaliers dangereux afin de limiter les risques pour la population et les professionnels de santé.</p>
        </div>

        <div className="pdf-section">
          <h2>Cadre législatif général</h2>
          
          <div className="article">
            <h3>Article 1 : Loi n°96-41 du 10 juin 1996</h3>
            <ul>
              <li>Établit les principes fondamentaux relatifs à la gestion des déchets, y compris les déchets hospitaliers dangereux</li>
              <li>Définit les catégories de déchets : dangereux, non dangereux, infectieux, chimiques, pharmaceutiques, radioactifs</li>
              <li>Impose aux producteurs de déchets l'obligation de tri, collecte, transport, traitement et élimination selon des normes strictes</li>
              <li>Prévoit des sanctions administratives et pénales en cas de manquement</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 2 : Loi n°2024-2 du 4 janvier 2024</h3>
            <ul>
              <li>Modifie et complète la loi n°96-41 pour renforcer le cadre juridique</li>
              <li>Introduit des obligations supplémentaires de traçabilité et de déclaration obligatoire des déchets dangereux</li>
              <li>Précise les responsabilités des établissements de santé et des prestataires agréés</li>
            </ul>
          </div>
        </div>

        <div className="pdf-section">
          <h2>Décrets et arrêtés d'application</h2>
          
          <div className="article">
            <h3>Article 3 : Décret n°2008-2745 du 28 juillet 2008</h3>
            <ul>
              <li>Définit les conditions et modalités de gestion des déchets d'activités sanitaires</li>
              <li>Fixe les règles de tri à la source, de collecte, de transport, de stockage temporaire et d'élimination</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 4 : Décret n°2012-2747</h3>
            <ul>
              <li>Complète le décret précédent en précisant les obligations de contrôle interne et externe</li>
              <li>Prévoit les exigences de sécurité lors du transport et du traitement des déchets dangereux</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 5 : Décret n°2014-2746</h3>
            <ul>
              <li>Règle les installations de traitement spécialisées (incinération, autoclavage, stérilisation)</li>
              <li>Introduit des normes techniques pour les équipements et la protection des travailleurs et de l'environnement</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 6 : Arrêté conjoint du 6 juin 2014</h3>
            <ul>
              <li>Définit les prescriptions obligatoires pour les conventions entre établissements de santé et prestataires agréés</li>
              <li>Rend obligatoire la contractualisation pour la collecte, le transport et le traitement des déchets dangereux</li>
            </ul>
          </div>
        </div>

        <div className="pdf-section">
          <h2>Circulaires et Manuel de procédures</h2>
          
          <div className="article">
            <h3>Article 7 : Manuel de procédures ANGED (2012, révisé 2014)</h3>
            <ul>
              <li>Fournit des directives détaillées sur le tri, le conditionnement, le stockage temporaire et l'élimination</li>
              <li>Prévoit le codage par couleur des contenants selon le type de déchet :
                <div className="color-coding">
                  <div className="color-item">
                    <span className="color-box red"></span>
                    <span>Rouge : déchets infectieux et piquants/tranchants</span>
                  </div>
                  <div className="color-item">
                    <span className="color-box yellow"></span>
                    <span>Jaune : déchets chimiques et pharmaceutiques</span>
                  </div>
                  <div className="color-item">
                    <span className="color-box green"></span>
                    <span>Vert : déchets non dangereux assimilables aux ordures ménagères</span>
                  </div>
                </div>
              </li>
              <li>Décrit les mesures de sécurité pour le personnel manipulant les déchets</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 8 : Circulaires ministérielles</h3>
            <ul>
              <li>Harmonisent les pratiques au sein des établissements sanitaires</li>
              <li>Imposent la tenue de registres de production et de suivi des déchets</li>
            </ul>
          </div>
        </div>

        <div className="pdf-section">
          <h2>Obligations des établissements de santé</h2>
          
          <div className="article">
            <h3>Article 9 : Organisation interne</h3>
            <ul>
              <li>Création d'un comité interne de gestion des déchets hospitaliers</li>
              <li>Désignation d'un responsable référent pour la gestion des déchets</li>
              <li>Mise en place de formations régulières pour le personnel</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 10 : Traçabilité et documentation</h3>
            <ul>
              <li>Maintien d'un registre détaillant : quantité, type et destination des déchets produits</li>
              <li>Bordereaux de suivi obligatoires pour chaque transfert vers un prestataire agréé</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 11 : Infrastructure et équipement</h3>
            <ul>
              <li>Stockage temporaire sécurisé et ventilé</li>
              <li>Contenants conformes aux normes sanitaires et environnementales</li>
              <li>Zone de stockage séparée selon le type de déchets</li>
            </ul>
          </div>
        </div>

        <div className="pdf-section">
          <h2>Sanctions et responsabilités</h2>
          
          <div className="article">
            <h3>Article 12 : Sanctions financières</h3>
            <ul>
              <li>Amendes prévues pour non-respect des obligations de tri, stockage, transport et traitement</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 13 : Responsabilité pénale</h3>
            <ul>
              <li>Les directeurs d'établissements peuvent être poursuivis en cas de mise en danger de la santé publique ou de pollution</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 14 : Sanctions administratives</h3>
            <ul>
              <li>Fermeture temporaire ou suspension d'activité possible pour les établissements en infraction répétée</li>
              <li>Saisie d'équipements des prestataires non agréés</li>
            </ul>
          </div>
        </div>

        <div className="pdf-section">
          <h2>État actuel et défis</h2>
          
          <div className="article">
            <h3>Article 15 : Production nationale</h3>
            <ul>
              <li>Environ 18 000 tonnes de déchets hospitaliers par an</li>
              <li>Une partie importante est classée dangereuse (~8 000 tonnes)</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 16 : Lacunes et difficultés</h3>
            <ul>
              <li>Non-respect systématique du tri et stockage non conforme</li>
              <li>Manque d'infrastructures adaptées dans certains établissements</li>
            </ul>
          </div>

          <div className="article">
            <h3>Article 17 : Initiatives récentes</h3>
            <ul>
              <li>Mise en place d'un système numérique ANGED pour la traçabilité complète</li>
              <li>Programmes de modernisation pour améliorer le tri, le traitement et la responsabilisation</li>
            </ul>
          </div>
        </div>
      </div>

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

export default Reglementation;