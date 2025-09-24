import React, { useState } from 'react';
import './Contact.css';
import fond from './login.png';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch('http://localhost:5000/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitMessage('Votre message a été envoyé avec succès !');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitMessage('Erreur lors de l\'envoi du message. Veuillez réessayer.');
      }
    } catch (error) {
      setSubmitMessage('Erreur de connexion. Veuillez vérifier votre connexion internet.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      {/* En-tête avec image de fond */}
      <div 
        className="page-header"
        style={{ backgroundImage: `url(${fond})` }}
      >
        <div className="header-overlay">
          <h1>Contact</h1>
          <p>N'hésitez pas à nous contacter pour toute question</p>
        </div>
      </div>
      
      <div className="contact-container">
        <div className="contact-content">
          <div className="contact-info">
            <h2>Nos coordonnées</h2>
            <div className="contact-detail">
              <i className="fas fa-envelope"></i>
              <p><strong>Email:</strong> contact@hygieneplus.com</p>
            </div>
            <div className="contact-detail">
              <i className="fas fa-phone"></i>
              <p><strong>Téléphone:</strong> +33 1 23 45 67 89</p>
            </div>
            <div className="contact-detail">
              <i className="fas fa-map-marker-alt"></i>
              <p><strong>Adresse:</strong> 123 Rue de l'Hygiène, 75000 Paris</p>
            </div>
            
            <div className="social-links">
              <h3>Suivez-nous</h3>
              <div className="social-icons">
                <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-twitter"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-linkedin-in"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Envoyez-nous un message</h2>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Votre nom complet"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Votre adresse email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                name="subject"
                placeholder="Sujet de votre message"
                value={formData.subject}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Votre message..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              ></textarea>
            </div>
            <button 
              type="submit" 
              className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Envoi en cours...
                </>
              ) : (
                <>
                  <i className="fas fa-paper-plane"></i>
                  Envoyer le message
                </>
              )}
            </button>
            
            {submitMessage && (
              <div className={`submit-message ${submitMessage.includes('succès') ? 'success' : 'error'}`}>
                {submitMessage}
              </div>
            )}
          </form>
        </div>

        <div className="map-section">
          <h2>Notre localisation</h2>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3220.249803052419!2d9.863817874689462!3d37.27426814144906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd8cce4b2dc5a5%3A0x9ad2cf95db5026c7!2sFacult%C3%A9%20des%20Sciences%20de%20Bizerte!5e0!3m2!1sfr!2stn!4v1695400000000!5m2!1sfr!2stn"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation Faculté des Sciences de Bizerte"
            ></iframe>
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

export default Contact;
