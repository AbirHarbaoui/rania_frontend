import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const user = JSON.parse(localStorage.getItem('user'));
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    CIN: user?.CIN || '',
    telephone: user?.telephone || '',
    adresse: user?.adresse || '',
    role: user?.role || '',
    profileImage: user?.profileImage || '/api/placeholder/200/200'
  });

  if (!user) {
    navigate('/login', { replace: true });
    return null;
  }

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageDataUrl = event.target.result;
        setFormData(prevState => ({
          ...prevState,
          profileImage: imageDataUrl
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    if (isEditing) {
      fileInputRef.current.click();
    }
  };

  const handleSave = () => {
    // Sauvegarder les modifications
    const updatedUser = { 
      ...user, 
      username: formData.username,
      email: formData.email,
      CIN: formData.CIN,
      telephone: formData.telephone,
      adresse: formData.adresse,
      profileImage: formData.profileImage
    };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setIsEditing(false);
    // Actualiser la page pour voir les changements
    window.location.reload();
  };

  const handleCancel = () => {
    setFormData({
      username: user.username,
      email: user.email,
      CIN: user.CIN,
      telephone: user.telephone,
      adresse: user.adresse,
      role: user.role,
      profileImage: user.profileImage || '/api/placeholder/200/200'
    });
    setIsEditing(false);
  };

  return (
    <div className="profile">
      <main>
        <div className="profile-header">
          <h1>Mon Profil</h1>
          <div className="profile-actions-top">
            {!isEditing ? (
              <button className="edit-btn" onClick={handleEditToggle}>
                ✏️
              </button>
            ) : (
              <div className="edit-mode-buttons">
                <button className="save-btn" onClick={handleSave}>
                  💾 Enregistrer
                </button>
                <button className="cancel-btn" onClick={handleCancel}>
                  ❌ Annuler
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="profile-container">
          <div className="profile-image-section">
            <div className="profile-image-container" onClick={triggerFileInput}>
              <img 
                src={formData.profileImage} 
                alt="Photo de profil" 
                className="profile-image"
              />
              {isEditing && (
                <div className="image-overlay">
                  <span>📷 Changer la photo</span>
                </div>
              )}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                style={{ display: 'none' }}
              />
            </div>
            <div className="profile-status">
              <div className="status-indicator online"></div>
              <span>En ligne</span>
            </div>
          </div>

          <div className="profile-info-section">
            <div className="user-info-card">
              <h3>📋 Informations personnelles</h3>
              
              <div className="info-grid">
                <div className="info-item">
                  <label>Nom d'utilisateur:</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                  ) : (
                    <span>{user.username}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>Email:</label>
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                  ) : (
                    <span>{user.email}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>CIN:</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="CIN"
                      value={formData.CIN}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                  ) : (
                    <span>{user.CIN}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>Téléphone:</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                  ) : (
                    <span>{user.telephone}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>Adresse:</label>
                  {isEditing ? (
                    <textarea
                      name="adresse"
                      value={formData.adresse}
                      onChange={handleInputChange}
                      className="edit-textarea"
                      rows="3"
                    />
                  ) : (
                    <span>{user.adresse}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>Rôle:</label>
                  <span className="role-badge">{user.role}</span>
                </div>
              </div>
            </div>

            {isEditing && (
              <div className="edit-notice">
                <p>⚠️ Les modifications seront sauvegardées localement</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;