import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    CIN: '',
    number: '',
    adress: '',
    password: '',
    confirmPassword: '',
    role: 'medecin'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Effacer les messages d'erreur/succès quand l'utilisateur tape
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Validation des mots de passe
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      setLoading(false);
      return;
    }

    try {
      // Préparer les données pour l'envoi (sans confirmPassword)
      const { confirmPassword, ...submitData } = formData;

      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Compte créé avec succès! Redirection...');
        // Sauvegarder les données utilisateur et rediriger après un délai
        localStorage.setItem('user', JSON.stringify(data.user));
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        setError(data.message || 'Erreur lors de l\'inscription');
      }
    } catch (error) {
      setError('Erreur de connexion au serveur. Vérifiez que le serveur est démarré.');
    } finally {
      setLoading(false);
    }
  };

  const switchToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass-effect">
        <div className="auth-logo">
          <h1>HYGIENEPLUS</h1>
        </div>
        
        <div className="auth-header">
          <h2>Inscription</h2>
          <p>Créez votre compte</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label>Nom d'utilisateur:</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                placeholder="Choisissez un nom d'utilisateur"
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="votre.email@exemple.com"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>CIN:</label>
              <input
                type="text"
                name="CIN"
                value={formData.CIN}
                onChange={handleChange}
                required
                placeholder="Votre numéro CIN"
              />
            </div>

            <div className="form-group">
              <label>Téléphone:</label>
              <input
                type="tel"
                name="number"
                value={formData.number}
                onChange={handleChange}
                required
                placeholder="+212 6 12 34 56 78"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Adresse:</label>
              <input
                type="text"
                name="adress"
                value={formData.adress}
                onChange={handleChange}
                required
                placeholder="Votre adresse complète"
              />
            </div>

            <div className="form-group">
              <label>Rôle:</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="medecin">Médecin</option>
                <option value="infirmier">Infirmier/Infirmière</option>
                <option value="ouvrier">Ouvrier/Ouvrière</option>
                <option value="hygiene">Hygiène</option>
                <option value="administrateur">Administrateur</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mot de passe:</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Minimum 6 caractères"
              />
            </div>

            <div className="form-group">
              <label>Confirmer le mot de passe:</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="Confirmez votre mot de passe"
              />
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <button type="submit" disabled={loading} className="auth-button">
            {loading ? 'Inscription...' : 'Créer un compte'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Déjà un compte?{' '}
            <span onClick={switchToLogin} className="auth-link">
              Se connecter
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;