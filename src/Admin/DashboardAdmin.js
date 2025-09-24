import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavbarAdmin from './NavbarAdmin';
import './DashboardAdmin.css';

// Composant pour les graphiques
const BarChart = ({ data, labels, title, color }) => {
  const maxValue = Math.max(...data, 1);
  
  return (
    <div className="chart-container">
      <h3>{title}</h3>
      <div className="bar-chart">
        {data.map((value, index) => (
          <div key={index} className="bar-container">
            <div className="bar-label">{labels[index]}</div>
            <div className="bar">
              <div 
                className="bar-fill" 
                style={{ 
                  height: `${(value / maxValue) * 100}%`,
                  backgroundColor: color
                }}
              ></div>
            </div>
            <div className="bar-value">{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PieChart = ({ data, labels, title, colors }) => {
  const total = data.reduce((sum, value) => sum + value, 0);
  let cumulativePercentage = 0;
  
  if (total === 0) {
    return (
      <div className="chart-container">
        <h3>{title}</h3>
        <div className="no-data-chart">Aucune donnée disponible</div>
      </div>
    );
  }
  
  return (
    <div className="chart-container">
      <h3>{title}</h3>
      <div className="pie-chart">
        <svg viewBox="0 0 100 100">
          {data.map((value, index) => {
            if (value === 0) return null;
            const percentage = (value / total) * 100;
            const startAngle = cumulativePercentage * 3.6;
            cumulativePercentage += percentage;
            const endAngle = cumulativePercentage * 3.6;
            
            const x1 = 50 + 40 * Math.cos((startAngle - 90) * (Math.PI / 180));
            const y1 = 50 + 40 * Math.sin((startAngle - 90) * (Math.PI / 180));
            const x2 = 50 + 40 * Math.cos((endAngle - 90) * (Math.PI / 180));
            const y2 = 50 + 40 * Math.sin((endAngle - 90) * (Math.PI / 180));
            
            const largeArcFlag = percentage > 50 ? 1 : 0;
            
            return (
              <path
                key={index}
                d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                fill={colors[index % colors.length]}
              />
            );
          })}
          <circle cx="50" cy="50" r="30" fill="white" />
        </svg>
        <div className="pie-legend">
          {labels.map((label, index) => (
            data[index] > 0 && (
              <div key={index} className="legend-item">
                <div 
                  className="legend-color" 
                  style={{ backgroundColor: colors[index % colors.length] }}
                ></div>
                <span>{label}: {data[index]} ({Math.round((data[index] / total) * 100)}%)</span>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
};

const DonutChart = ({ data, labels, title, colors, centerText }) => {
  const total = data.reduce((sum, value) => sum + value, 0);
  let cumulativePercentage = 0;
  
  if (total === 0) {
    return (
      <div className="chart-container">
        <h3>{title}</h3>
        <div className="no-data-chart">Aucune donnée disponible</div>
      </div>
    );
  }
  
  return (
    <div className="chart-container">
      <h3>{title}</h3>
      <div className="donut-chart">
        <svg viewBox="0 0 100 100">
          {data.map((value, index) => {
            if (value === 0) return null;
            const percentage = (value / total) * 100;
            const startAngle = cumulativePercentage * 3.6;
            cumulativePercentage += percentage;
            const endAngle = cumulativePercentage * 3.6;
            
            const x1 = 50 + 35 * Math.cos((startAngle - 90) * (Math.PI / 180));
            const y1 = 50 + 35 * Math.sin((startAngle - 90) * (Math.PI / 180));
            const x2 = 50 + 35 * Math.cos((endAngle - 90) * (Math.PI / 180));
            const y2 = 50 + 35 * Math.sin((endAngle - 90) * (Math.PI / 180));
            
            const x3 = 50 + 20 * Math.cos((endAngle - 90) * (Math.PI / 180));
            const y3 = 50 + 20 * Math.sin((endAngle - 90) * (Math.PI / 180));
            const x4 = 50 + 20 * Math.cos((startAngle - 90) * (Math.PI / 180));
            const y4 = 50 + 20 * Math.sin((startAngle - 90) * (Math.PI / 180));
            
            const largeArcFlag = percentage > 50 ? 1 : 0;
            
            return (
              <path
                key={index}
                d={`M ${x1} ${y1} A 35 35 0 ${largeArcFlag} 1 ${x2} ${y2} L ${x3} ${y3} A 20 20 0 ${largeArcFlag} 0 ${x4} ${y4} Z`}
                fill={colors[index % colors.length]}
              />
            );
          })}
          <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="8" fontWeight="bold">
            {centerText}
          </text>
        </svg>
        <div className="donut-legend">
          {labels.map((label, index) => (
            data[index] > 0 && (
              <div key={index} className="legend-item">
                <div 
                  className="legend-color" 
                  style={{ backgroundColor: colors[index % colors.length] }}
                ></div>
                <span>{label}: {data[index]}</span>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
};

const DashboardAdmin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [qcmResults, setQcmResults] = useState([]);
  const [filteredQcmResults, setFilteredQcmResults] = useState([]);
  const [stats, setStats] = useState({});
  const [qcmStats, setQcmStats] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [contactSearchTerm, setContactSearchTerm] = useState('');
  const [qcmSearchTerm, setQcmSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [selectedQcmResult, setSelectedQcmResult] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showContactViewModal, setShowContactViewModal] = useState(false);
  const [showContactDeleteModal, setShowContactDeleteModal] = useState(false);
  const [showQcmViewModal, setShowQcmViewModal] = useState(false);
  const [showQcmDeleteModal, setShowQcmDeleteModal] = useState(false);
  const [newUser, setNewUser] = useState({
    username: '',
    email: '',
    password: '',
    CIN: '',
    telephone: '',
    adresse: ''
  });
  const navigate = useNavigate();

  // Rôles disponibles
  const roles = ['medecin', 'infirmier', 'ouvrier', 'hygiene', 'administrateur'];
  const colors = ['#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0'];
  const qcmColors = ['#4CAF50', '#FF9800', '#F44336']; // Vert, Orange, Rouge
  const scoreColors = ['#F44336', '#FF9800', '#4CAF50']; // Rouge, Orange, Vert

  // Charger les statistiques
  const fetchStats = async () => {
    try {
      const statsData = {};
      for (const role of roles) {
        const response = await fetch(`http://localhost:5000/${role}s`);
        if (response.ok) {
          const data = await response.json();
          statsData[role] = data.length;
        }
      }
      setStats(statsData);
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques:', error);
    }
  };

  // Calculer les statistiques QCM
  const calculateQcmStats = () => {
    if (qcmResults.length === 0) {
      setQcmStats({
        totalResults: 0,
        averageScore: 0,
        excellentScores: 0, // >= 80%
        goodScores: 0,      // 60-79%
        poorScores: 0,      // < 60%
        uniqueUsers: 0,
        recentTests: 0      // Tests des 7 derniers jours
      });
      return;
    }

    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const uniqueUsers = new Set(qcmResults.map(result => result.userEmail)).size;
    const totalScore = qcmResults.reduce((sum, result) => sum + result.percentage, 0);
    const averageScore = Math.round(totalScore / qcmResults.length);
    
    const excellentScores = qcmResults.filter(result => result.percentage >= 80).length;
    const goodScores = qcmResults.filter(result => result.percentage >= 60 && result.percentage < 80).length;
    const poorScores = qcmResults.filter(result => result.percentage < 60).length;
    
    const recentTests = qcmResults.filter(result => new Date(result.date) >= sevenDaysAgo).length;

    setQcmStats({
      totalResults: qcmResults.length,
      averageScore,
      excellentScores,
      goodScores,
      poorScores,
      uniqueUsers,
      recentTests
    });
  };

  // Charger les utilisateurs selon le rôle
  const fetchUsers = async (role) => {
    try {
      const response = await fetch(`http://localhost:5000/${role}s`);
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
      } else {
        console.error('Erreur lors du chargement des utilisateurs');
      }
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  // Charger les messages de contact
  const fetchContacts = async () => {
    try {
      const response = await fetch('http://localhost:5000/contacts');
      if (response.ok) {
        const data = await response.json();
        setContacts(data);
        setFilteredContacts(data);
      } else {
        console.error('Erreur lors du chargement des messages de contact');
      }
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  // Charger les résultats QCM
  const fetchQcmResults = async () => {
    try {
      const response = await fetch('http://localhost:5000/get-all-qcm-results');
      if (response.ok) {
        const data = await response.json();
        setQcmResults(data);
        setFilteredQcmResults(data);
      } else {
        console.error('Erreur lors du chargement des résultats QCM');
      }
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  // Supprimer un message de contact
  const deleteContact = async (contactId) => {
    try {
      const response = await fetch(`http://localhost:5000/contact/${contactId}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        alert('Message supprimé avec succès');
        fetchContacts();
        setShowContactDeleteModal(false);
      } else {
        const errorData = await response.json();
        alert(`Erreur lors de la suppression: ${errorData.message}`);
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la suppression');
    }
  };

  // Supprimer un résultat QCM
  const deleteQcmResult = async (resultId) => {
    try {
      const response = await fetch(`http://localhost:5000/delete-qcm-result/${resultId}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        alert('Résultat QCM supprimé avec succès');
        fetchQcmResults();
        setShowQcmDeleteModal(false);
      } else {
        const errorData = await response.json();
        alert(`Erreur lors de la suppression: ${errorData.message}`);
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la suppression');
    }
  };

  // Filtrer les utilisateurs par recherche
  useEffect(() => {
    if (searchTerm === '') {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(user => 
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.CIN.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  }, [searchTerm, users]);

  // Filtrer les messages de contact par recherche
  useEffect(() => {
    if (contactSearchTerm === '') {
      setFilteredContacts(contacts);
    } else {
      const filtered = contacts.filter(contact => 
        contact.nom.toLowerCase().includes(contactSearchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(contactSearchTerm.toLowerCase()) ||
        contact.sujet.toLowerCase().includes(contactSearchTerm.toLowerCase()) ||
        contact.message.toLowerCase().includes(contactSearchTerm.toLowerCase())
      );
      setFilteredContacts(filtered);
    }
  }, [contactSearchTerm, contacts]);

  // Filtrer les résultats QCM par recherche
  useEffect(() => {
    if (qcmSearchTerm === '') {
      setFilteredQcmResults(qcmResults);
    } else {
      const filtered = qcmResults.filter(result => 
        result.userEmail.toLowerCase().includes(qcmSearchTerm.toLowerCase()) ||
        result.category?.toLowerCase().includes(qcmSearchTerm.toLowerCase())
      );
      setFilteredQcmResults(filtered);
    }
  }, [qcmSearchTerm, qcmResults]);

  // Calculer stats QCM quand les données changent
  useEffect(() => {
    calculateQcmStats();
  }, [qcmResults]);

  // Déconnexion
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Charger toutes les données au montage
  useEffect(() => {
    fetchStats();
    fetchContacts();
    fetchQcmResults();
  }, []);

  // Charger données quand onglet change
  useEffect(() => {
    if (activeTab !== 'dashboard' && activeTab !== 'contacts' && activeTab !== 'qcm-results') {
      fetchUsers(activeTab);
      setSearchTerm('');
    } else if (activeTab === 'contacts') {
      fetchContacts();
      setContactSearchTerm('');
    } else if (activeTab === 'qcm-results') {
      fetchQcmResults();
      setQcmSearchTerm('');
    }
  }, [activeTab]);

  // Ouvrir modale de consultation utilisateur
  const handleViewUser = (user) => {
    setSelectedUser(user);
    setShowViewModal(true);
  };

  // Ouvrir modale de consultation message
  const handleViewContact = (contact) => {
    setSelectedContact(contact);
    setShowContactViewModal(true);
  };

  // Ouvrir modale de consultation résultat QCM
  const handleViewQcmResult = (result) => {
    setSelectedQcmResult(result);
    setShowQcmViewModal(true);
  };

  // Ouvrir modale d'édition
  const handleEditUser = (user) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  // Ouvrir modale de suppression utilisateur
  const handleDeleteUser = (user) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  // Ouvrir modale de suppression message
  const handleDeleteContact = (contact) => {
    setSelectedContact(contact);
    setShowContactDeleteModal(true);
  };

  // Ouvrir modale de suppression résultat QCM
  const handleDeleteQcmResult = (result) => {
    setSelectedQcmResult(result);
    setShowQcmDeleteModal(true);
  };

  // Confirmer la suppression utilisateur
  const confirmDelete = async () => {
    try {
      const response = await fetch(`http://localhost:5000/user/${activeTab}/${selectedUser._id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        alert('Utilisateur supprimé avec succès');
        fetchUsers(activeTab);
        setShowDeleteModal(false);
      } else {
        alert('Erreur lors de la suppression');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la suppression');
    }
  };

  // Confirmer la suppression message
  const confirmContactDelete = async () => {
    if (selectedContact) {
      await deleteContact(selectedContact._id);
    }
  };

  // Confirmer la suppression résultat QCM
  const confirmQcmDelete = async () => {
    if (selectedQcmResult) {
      await deleteQcmResult(selectedQcmResult._id);
    }
  };

  // Ajouter un nouvel utilisateur
  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/register/${activeTab}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newUser),
      });
      
      if (response.ok) {
        alert('Utilisateur ajouté avec succès');
        setShowAddModal(false);
        setNewUser({
          username: '',
          email: '',
          password: '',
          CIN: '',
          telephone: '',
          adresse: ''
        });
        fetchUsers(activeTab);
      } else {
        alert('Erreur lors de l\'ajout');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'ajout');
    }
  };

  // Mettre à jour un utilisateur
  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/user/${activeTab}/${selectedUser._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(selectedUser),
      });
      
      if (response.ok) {
        alert('Utilisateur modifié avec succès');
        setShowEditModal(false);
        fetchUsers(activeTab);
      } else {
        alert('Erreur lors de la modification');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la modification');
    }
  };

  // Formater le nom du rôle
  const formatRoleName = (role) => {
    const roleNames = {
      'medecin': 'Médecin',
      'infirmier': 'Infirmier',
      'ouvrier': 'Ouvrier',
      'hygiene': 'Agent d\'Hygiène',
      'administrateur': 'Administrateur',
      'contacts': 'Messages de contact',
      'qcm-results': 'Résultats QCM'
    };
    return roleNames[role] || role;
  };

  // Formater la date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Obtenir la couleur du score
  const getScoreColor = (percentage) => {
    if (percentage >= 80) return '#4CAF50'; // Vert
    if (percentage >= 60) return '#FF9800'; // Orange
    return '#F44336'; // Rouge
  };

  // Préparer les données pour les graphiques
  const chartData = roles.map(role => stats[role] || 0);
  const chartLabels = roles.map(role => formatRoleName(role));

  // Données pour les graphiques QCM
  const qcmScoreData = [qcmStats.poorScores, qcmStats.goodScores, qcmStats.excellentScores];
  const qcmScoreLabels = ['Faible (<60%)', 'Bon (60-79%)', 'Excellent (≥80%)'];

  return (
    <div className="dashboard-admin">

      <div className="admin-container">
        {/* Sidebar */}
        <div className="admin-sidebar">
          <div className="sidebar-header">
            <h3>Menu Administrateur</h3>
          </div>
          <ul className="sidebar-menu">
            <li 
              className={activeTab === 'dashboard' ? 'active' : ''}
              onClick={() => setActiveTab('dashboard')}
            >
              <span className="menu-icon">📊</span>
              <span className="menu-text">Tableau de bord</span>
            </li>
            <li 
              className={activeTab === 'administrateur' ? 'active' : ''}
              onClick={() => setActiveTab('administrateur')}
            >
              <span className="menu-icon">👑</span>
              <span className="menu-text">Administrateurs</span>
            </li>
            <li 
              className={activeTab === 'medecin' ? 'active' : ''}
              onClick={() => setActiveTab('medecin')}
            >
              <span className="menu-icon">🩺</span>
              <span className="menu-text">Médecins</span>
            </li>
            <li 
              className={activeTab === 'infirmier' ? 'active' : ''}
              onClick={() => setActiveTab('infirmier')}
            >
              <span className="menu-icon">💉</span>
              <span className="menu-text">Infirmiers</span>
            </li>
            <li 
              className={activeTab === 'ouvrier' ? 'active' : ''}
              onClick={() => setActiveTab('ouvrier')}
            >
              <span className="menu-icon">🛠️</span>
              <span className="menu-text">Ouvriers</span>
            </li>
            <li 
              className={activeTab === 'hygiene' ? 'active' : ''}
              onClick={() => setActiveTab('hygiene')}
            >
              <span className="menu-icon">🧼</span>
              <span className="menu-text">Agents d'hygiène</span>
            </li>
            <li 
              className={activeTab === 'contacts' ? 'active' : ''}
              onClick={() => setActiveTab('contacts')}
            >
              <span className="menu-icon">📧</span>
              <span className="menu-text">Messages de contact</span>
            </li>
            <li 
              className={activeTab === 'qcm-results' ? 'active' : ''}
              onClick={() => setActiveTab('qcm-results')}
            >
              <span className="menu-icon">📝</span>
              <span className="menu-text">Résultats QCM</span>
            </li>
          </ul>
        </div>

        {/* Contenu principal */}
        <div className="admin-content">
          {activeTab === 'dashboard' && (
            <div className="dashboard-content">
              <div className="content-header">
                <h1>Tableau de Bord Administrateur</h1>
                <p>Bienvenue dans l'interface d'administration du système</p>
              </div>
              
              <div className="stats-container">
                {roles.map(role => (
                  <div key={role} className="stat-card" onClick={() => setActiveTab(role)}>
                    <div className="stat-icon">
                      {role === 'medecin' && '🩺'}
                      {role === 'infirmier' && '💉'}
                      {role === 'ouvrier' && '🛠️'}
                      {role === 'hygiene' && '🧼'}
                      {role === 'administrateur' && '👑'}
                    </div>
                    <div className="stat-info">
                      <h3>{formatRoleName(role)}s</h3>
                      <div className="stat-number">{stats[role] || 0}</div>
                      <p className="stat-label">Utilisateurs enregistrés</p>
                    </div>
                  </div>
                ))}
                
                {/* Carte QCM */}
                <div className="stat-card" onClick={() => setActiveTab('qcm-results')}>
                  <div className="stat-icon">📝</div>
                  <div className="stat-info">
                    <h3>QCM</h3>
                    <div className="stat-number">{qcmResults.length}</div>
                    <p className="stat-label">Résultats enregistrés</p>
                  </div>
                </div>
                
                {/* Carte Messages */}
                <div className="stat-card" onClick={() => setActiveTab('contacts')}>
                  <div className="stat-icon">📧</div>
                  <div className="stat-info">
                    <h3>Messages</h3>
                    <div className="stat-number">{contacts.length}</div>
                    <p className="stat-label">Messages de contact</p>
                  </div>
                </div>
              </div>

              <div className="charts-container">
                <div className="chart-row">
                  <div className="chart-card">
                    <BarChart 
                      data={chartData} 
                      labels={chartLabels} 
                      title="Répartition des utilisateurs par rôle"
                      color="#2196F3"
                    />
                  </div>
                  <div className="chart-card">
                    <PieChart 
                      data={chartData} 
                      labels={chartLabels} 
                      title="Distribution des utilisateurs"
                      colors={colors}
                    />
                  </div>
                </div>
                
                {qcmResults.length > 0 && (
                  <>
                    <div className="chart-row">
                      
                      <div className="chart-card">
                        <div className="stats-summary">
                          <h3>Statistiques QCM</h3>
                          <div className="summary-grid">
                            <div className="summary-item">
                              <div className="summary-number">{qcmStats.totalResults}</div>
                              <div className="summary-label">Total tests</div>
                            </div>
                            <div className="summary-item">
                              <div className="summary-number">{qcmStats.uniqueUsers}</div>
                              <div className="summary-label">Utilisateurs uniques</div>
                            </div>
                            <div className="summary-item">
                              <div className="summary-number">{qcmStats.averageScore}%</div>
                              <div className="summary-label">Score moyen</div>
                            </div>
                            <div className="summary-item">
                              <div className="summary-number">{qcmStats.recentTests}</div>
                              <div className="summary-label">Tests cette semaine</div>
                            </div>
                            <div className="summary-item excellent">
                              <div className="summary-number">{qcmStats.excellentScores}</div>
                              <div className="summary-label">Scores excellents</div>
                            </div>
                            <div className="summary-item poor">
                              <div className="summary-number">{qcmStats.poorScores}</div>
                              <div className="summary-label">Scores faibles</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="chart-row">
                      <div className="chart-card">
                        <BarChart 
                          data={[
                            qcmStats.recentTests,
                            qcmStats.totalResults - qcmStats.recentTests,
                            qcmStats.uniqueUsers,
                            contacts.length
                          ]} 
                          labels={['Tests récents', 'Tests anciens', 'Utilisateurs QCM', 'Messages']} 
                          title="Activité du système"
                          color="#9C27B0"
                        />
                      </div>
                      
                    </div>
                  </>
                )}
                
              </div>
                
            </div>
          )}

          {activeTab !== 'dashboard' && activeTab !== 'contacts' && activeTab !== 'qcm-results' && (
            <div className="users-list">
              <div className="list-header">
                <h2>Liste des {formatRoleName(activeTab)}s</h2>
                <span className="user-count">{filteredUsers.length} utilisateur(s)</span>
              </div>
              
              <div className="list-controls">
                <div className="controls-row">
                  <button 
                    className="action-btn add-btn"
                    onClick={() => setShowAddModal(true)}
                  >
                    <span className="btn-icon">➕</span>
                    Ajouter un {formatRoleName(activeTab)}
                  </button>

                  <div className="search-container">
                    <span className="search-icon">🔍</span>
                    <input
                      type="text"
                      placeholder="Rechercher un utilisateur..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Nom d'utilisateur</th>
                      <th>Email</th>
                      <th>CIN</th>
                      <th>Téléphone</th>
                      <th>Adresse</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map(user => (
                        <tr key={user._id}>
                          <td>{user.username}</td>
                          <td>{user.email}</td>
                          <td>{user.CIN}</td>
                          <td>{user.telephone}</td>
                          <td>{user.adresse}</td>
                          <td>
                            <div className="table-action-buttons">
                              <button 
                                className="view-btn"
                                onClick={() => handleViewUser(user)}
                                title="Consulter"
                              >
                                👁️
                              </button>
                              <button 
                                className="edit-btn"
                                onClick={() => handleEditUser(user)}
                                title="Modifier"
                              >
                                ✏️
                              </button>
                              <button 
                                className="delete-btn"
                                onClick={() => handleDeleteUser(user)}
                                title="Supprimer"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="no-data">
                          Aucun {formatRoleName(activeTab)} trouvé
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'contacts' && (
            <div className="contacts-list">
              <div className="list-header">
                <h2>Liste des Messages de Contact</h2>
                <span className="user-count">{filteredContacts.length} message(s)</span>
              </div>
              
              <div className="list-controls">
                <div className="controls-row">
                  <div className="search-container">
                    <span className="search-icon">🔍</span>
                    <input
                      type="text"
                      placeholder="Rechercher un message..."
                      value={contactSearchTerm}
                      onChange={(e) => setContactSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Nom</th>
                      <th>Email</th>
                      <th>Sujet</th>
                      <th>Message</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredContacts.length > 0 ? (
                      filteredContacts.map(contact => (
                        <tr key={contact._id}>
                          <td>{formatDate(contact.date)}</td>
                          <td>{contact.nom}</td>
                          <td>{contact.email}</td>
                          <td>{contact.sujet}</td>
                          <td className="message-cell">
                            {contact.message.length > 50 
                              ? `${contact.message.substring(0, 50)}...` 
                              : contact.message}
                          </td>
                          <td>
                            <div className="table-action-buttons">
                              <button 
                                className="view-btn"
                                onClick={() => handleViewContact(contact)}
                                title="Consulter"
                              >
                                👁️
                              </button>
                              <button 
                                className="delete-btn"
                                onClick={() => handleDeleteContact(contact)}
                                title="Supprimer"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="no-data">
                          Aucun message de contact trouvé
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'qcm-results' && (
            <div className="qcm-results-list">
              <div className="list-header">
                <h2>Liste des Résultats QCM</h2>
                <span className="user-count">{filteredQcmResults.length} résultat(s)</span>
              </div>
              
              <div className="list-controls">
                <div className="controls-row">
                  <div className="search-container">
                    <span className="search-icon">🔍</span>
                    <input
                      type="text"
                      placeholder="Rechercher par email ou catégorie..."
                      value={qcmSearchTerm}
                      onChange={(e) => setQcmSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Utilisateur</th>
                      <th>Score</th>
                      <th>Pourcentage</th>
                      <th>Total Questions</th>
                      <th>Catégorie</th>
                      <th>Durée</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredQcmResults.length > 0 ? (
                      filteredQcmResults.map(result => (
                        <tr key={result._id}>
                          <td>{formatDate(result.date)}</td>
                          <td>{result.userEmail}</td>
                          <td>
                            <span className="score-badge">
                              {result.score}/{result.totalQuestions}
                            </span>
                          </td>
                          <td>
                            <span 
                              className="percentage-badge" 
                              style={{ color: getScoreColor(result.percentage) }}
                            >
                              {result.percentage}%
                            </span>
                          </td>
                          <td>{result.totalQuestions}</td>
                          <td>{result.category || 'Général'}</td>
                          <td>{result.duration ? `${result.duration}min` : 'N/A'}</td>
                          <td>
                            <div className="table-action-buttons">
                              <button 
                                className="view-btn"
                                onClick={() => handleViewQcmResult(result)}
                                title="Consulter"
                              >
                                👁️
                              </button>
                              <button 
                                className="delete-btn"
                                onClick={() => handleDeleteQcmResult(result)}
                                title="Supprimer"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="no-data">
                          Aucun résultat QCM trouvé
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modale d'ajout */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Ajouter un {formatRoleName(activeTab)}</h3>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddUser}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Nom d'utilisateur</label>
                  <input
                    type="text"
                    value={newUser.username}
                    onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Mot de passe</label>
                  <input
                    type="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CIN</label>
                  <input
                    type="text"
                    value={newUser.CIN}
                    onChange={(e) => setNewUser({...newUser, CIN: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Téléphone</label>
                  <input
                    type="text"
                    value={newUser.telephone}
                    onChange={(e) => setNewUser({...newUser, telephone: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Adresse</label>
                  <input
                    type="text"
                    value={newUser.adresse}
                    onChange={(e) => setNewUser({...newUser, adresse: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setShowAddModal(false)}>Annuler</button>
                <button type="submit">Ajouter</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modale de consultation utilisateur */}
      {showViewModal && selectedUser && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Détails de l'utilisateur</h3>
              <button className="close-btn" onClick={() => setShowViewModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="user-details">
                <div className="detail-row">
                  <span className="detail-label">Nom d'utilisateur:</span>
                  <span className="detail-value">{selectedUser.username}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{selectedUser.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">CIN:</span>
                  <span className="detail-value">{selectedUser.CIN}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Téléphone:</span>
                  <span className="detail-value">{selectedUser.telephone}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Adresse:</span>
                  <span className="detail-value">{selectedUser.adresse}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Rôle:</span>
                  <span className="detail-value">{formatRoleName(activeTab)}</span>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowViewModal(false)}>Fermer</button>
            </div>
          </div>
        </div>
      )}

      {/* Modale de consultation message */}
      {showContactViewModal && selectedContact && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Détails du Message</h3>
              <button className="close-btn" onClick={() => setShowContactViewModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="contact-details">
                <div className="detail-row">
                  <span className="detail-label">Date:</span>
                  <span className="detail-value">{formatDate(selectedContact.date)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Nom:</span>
                  <span className="detail-value">{selectedContact.nom}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{selectedContact.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Sujet:</span>
                  <span className="detail-value">{selectedContact.sujet}</span>
                </div>
                <div className="detail-row full-width">
                  <span className="detail-label">Message:</span>
                  <div className="detail-value message-content">
                    {selectedContact.message}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowContactViewModal(false)}>Fermer</button>
            </div>
          </div>
        </div>
      )}

      {/* Modale de consultation résultat QCM */}
      {showQcmViewModal && selectedQcmResult && (
        <div className="modal-overlay">
          <div className="modal qcm-modal">
            <div className="modal-header">
              <h3>Détails du Résultat QCM</h3>
              <button className="close-btn" onClick={() => setShowQcmViewModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="qcm-details">
                <div className="qcm-overview">
                  <div className="detail-row">
                    <span className="detail-label">Date:</span>
                    <span className="detail-value">{formatDate(selectedQcmResult.date)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Utilisateur:</span>
                    <span className="detail-value">{selectedQcmResult.userEmail}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Catégorie:</span>
                    <span className="detail-value">{selectedQcmResult.category || 'Général'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Score:</span>
                    <span className="detail-value">
                      <span className="score-display">
                        {selectedQcmResult.score}/{selectedQcmResult.totalQuestions}
                      </span>
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Pourcentage:</span>
                    <span className="detail-value">
                      <span 
                        className="percentage-display" 
                        style={{ color: getScoreColor(selectedQcmResult.percentage) }}
                      >
                        {selectedQcmResult.percentage}%
                      </span>
                    </span>
                  </div>
                  {selectedQcmResult.duration && (
                    <div className="detail-row">
                      <span className="detail-label">Durée:</span>
                      <span className="detail-value">{selectedQcmResult.duration} minutes</span>
                    </div>
                  )}
                </div>

                <div className="qcm-answers">
                  <h4>Détails des Réponses:</h4>
                  <div className="answers-list">
                    {selectedQcmResult.answers && selectedQcmResult.answers.map((answer, index) => (
                      <div key={index} className="answer-item">
                        <div className="question-header">
                          <span className="question-number">Question {index + 1}</span>
                          <span className={`answer-status ${answer.correct ? 'correct' : 'incorrect'}`}>
                            {answer.correct ? '✓ Correcte' : '✗ Incorrecte'}
                          </span>
                        </div>
                        <div className="question-text">
                          {answer.question || `Question ${index + 1}`}
                        </div>
                        <div className="answer-details">
                          <div className="user-answer">
                            <strong>Réponse donnée:</strong> {answer.userAnswer}
                          </div>
                          {!answer.correct && answer.correctAnswer && (
                            <div className="correct-answer">
                              <strong>Bonne réponse:</strong> {answer.correctAnswer}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowQcmViewModal(false)}>Fermer</button>
            </div>
          </div>
        </div>
      )}

      {/* Modale d'édition */}
      {showEditModal && selectedUser && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Modifier l'utilisateur</h3>
              <button className="close-btn" onClick={() => setShowEditModal(false)}>×</button>
            </div>
            <form onSubmit={handleUpdateUser}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Nom d'utilisateur</label>
                  <input
                    type="text"
                    value={selectedUser.username}
                    onChange={(e) => setSelectedUser({...selectedUser, username: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={selectedUser.email}
                    onChange={(e) => setSelectedUser({...selectedUser, email: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CIN</label>
                  <input
                    type="text"
                    value={selectedUser.CIN}
                    onChange={(e) => setSelectedUser({...selectedUser, CIN: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Téléphone</label>
                  <input
                    type="text"
                    value={selectedUser.telephone}
                    onChange={(e) => setSelectedUser({...selectedUser, telephone: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Adresse</label>
                  <input
                    type="text"
                    value={selectedUser.adresse}
                    onChange={(e) => setSelectedUser({...selectedUser, adresse: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setShowEditModal(false)}>Annuler</button>
                <button type="submit">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modale de suppression utilisateur */}
      {showDeleteModal && selectedUser && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Confirmer la suppression</h3>
              <button className="close-btn" onClick={() => setShowDeleteModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>Êtes-vous sûr de vouloir supprimer l'utilisateur <strong>{selectedUser.username}</strong> ?</p>
              <p>Cette action est irréversible.</p>
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowDeleteModal(false)}>Annuler</button>
              <button className="delete-confirm-btn" onClick={confirmDelete}>Supprimer</button>
            </div>
          </div>
        </div>
      )}

      {/* Modale de suppression message */}
      {showContactDeleteModal && selectedContact && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Confirmer la suppression</h3>
              <button className="close-btn" onClick={() => setShowContactDeleteModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>Êtes-vous sûr de vouloir supprimer le message de <strong>{selectedContact.nom}</strong> ?</p>
              <p>Sujet: {selectedContact.sujet}</p>
              <p>Cette action est irréversible.</p>
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowContactDeleteModal(false)}>Annuler</button>
              <button className="delete-confirm-btn" onClick={confirmContactDelete}>Supprimer</button>
            </div>
          </div>
        </div>
      )}

      {/* Modale de suppression résultat QCM */}
      {showQcmDeleteModal && selectedQcmResult && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Confirmer la suppression</h3>
              <button className="close-btn" onClick={() => setShowQcmDeleteModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>Êtes-vous sûr de vouloir supprimer ce résultat QCM ?</p>
              <p><strong>Utilisateur:</strong> {selectedQcmResult.userEmail}</p>
              <p><strong>Score:</strong> {selectedQcmResult.score}/{selectedQcmResult.totalQuestions} ({selectedQcmResult.percentage}%)</p>
              <p><strong>Date:</strong> {formatDate(selectedQcmResult.date)}</p>
              <p>Cette action est irréversible.</p>
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowQcmDeleteModal(false)}>Annuler</button>
              <button className="delete-confirm-btn" onClick={confirmQcmDelete}>Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardAdmin;