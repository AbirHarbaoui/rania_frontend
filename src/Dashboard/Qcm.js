import React, { useState, useEffect } from 'react';
import './Qcm.css';
import fond from './login.png';

const Qcm = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [showCorrection, setShowCorrection] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [qcmHistory, setQcmHistory] = useState([]);
  const [answers, setAnswers] = useState(Array(50).fill(null));
  const [userEmail, setUserEmail] = useState('');

  // Récupérer l'email de l'utilisateur connecté au chargement du composant
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      setUserEmail(user.email);
      // Charger l'historique des QCM de l'utilisateur
      loadQcmHistory(user.email);
    }
  }, []);

  const loadQcmHistory = async (email) => {
    try {
      const response = await fetch(`http://localhost:5000/get-qcm-results/${email}`);
      if (response.ok) {
        const history = await response.json();
        setQcmHistory(history);
      }
    } catch (error) {
      console.error('Erreur lors du chargement de l\'historique:', error);
    }
  };

  const saveQcmResult = async () => {
    try {
      const qcmData = {
        userEmail: userEmail,
        score: score,
        totalQuestions: questions.length,
        percentage: ((score / questions.length) * 100).toFixed(1),
        answers: answers.map((answer, index) => ({
          questionNumber: index + 1,
          userAnswer: answer !== null ? questions[index].options[answer] : 'Non répondue',
          correctAnswer: questions[index].options[questions[index].correctAnswer],
          isCorrect: answer === questions[index].correctAnswer
        }))
      };

      const response = await fetch('http://localhost:5000/save-qcm-result', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(qcmData)
      });

      if (response.ok) {
        console.log('Résultat sauvegardé avec succès');
        // Recharger l'historique
        loadQcmHistory(userEmail);
      }
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  };

  const questions = [
    {
      category: "A. Organisation et formation",
      question: "Votre service dispose-t-il d'un référent déchets ?",
      options: ["Oui", "Non", "Je ne sais pas"],
      correctAnswer: 0
    },
    {
      category: "A. Organisation et formation",
      question: "Êtes-vous consulté pour améliorer les procédures de tri ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "A. Organisation et formation",
      question: "Avez-vous déjà reçu une formation sur la gestion des déchets hospitaliers ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "A. Organisation et formation",
      question: "La formation est-elle régulière et actualisée ?",
      options: ["Oui", "Non", "Je ne sais pas"],
      correctAnswer: 0
    },
    {
      category: "A. Organisation et formation",
      question: "Savez-vous qui contacter en cas de problème lié aux déchets ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "B. Tri et collecte des déchets",
      question: "Le tri est-il contrôlé régulièrement dans votre service ?",
      options: ["Oui", "Non", "Je ne sais pas"],
      correctAnswer: 0
    },
    {
      category: "B. Tri et collecte des déchets",
      question: "Êtes-vous informé des erreurs de tri signalées ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "B. Tri et collecte des déchets",
      question: "Les contenants adaptés (poubelles, sacs, boîtes à aiguilles) sont-ils toujours disponibles ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "B. Tri et collecte des déchets",
      question: "Le code couleur des sacs est-il respecté (ex : jaune pour DASRI) ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "B. Tri et collecte des déchets",
      question: "Les contenants pour déchets piquants/coupants sont-ils remplis à moins de 3⁄4 avant élimination ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "B. Tri et collecte des déchets",
      question: "Les sacs de déchets sont-ils fermés correctement avant transport ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "B. Tri et collecte des déchets",
      question: "Y a-t-il un lieu de stockage intermédiaire dédié aux déchets ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "C. Risques et sécurité",
      question: "Avez-vous déjà eu un accident d'exposition (piqûre, coupure) lié aux déchets ?",
      options: ["Oui", "Non"],
      correctAnswer: 1
    },
    {
      category: "C. Risques et sécurité",
      question: "Savez-vous quelle est la procédure à suivre en cas d'accident d'exposition au sang ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "C. Risques et sécurité",
      question: "Portez-vous systématiquement des gants lors de la manipulation des DASRI ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "C. Risques et sécurité",
      question: "Portez-vous d'autres EPI (masque, blouse, lunettes) si nécessaire ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "C. Risques et sécurité",
      question: "Le personnel chargé du ramassage porte-t-il une tenue spécifique ?",
      options: ["Oui", "Non", "Je ne sais pas"],
      correctAnswer: 0
    },
    {
      category: "D. Hygiène hospitalière",
      question: "Avez-vous un point d'eau ou une solution hydroalcoolique à proximité de votre poste ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "D. Hygiène hospitalière",
      question: "Réalisez-vous une hygiène des mains avant et après chaque soin ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "D. Hygiène hospitalière",
      question: "Le lavage des mains dure-t-il 20 à 30 secondes ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "D. Hygiène hospitalière",
      question: "Savez-vous identifier les 5 moments de l'hygiène des mains de l'OMS ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "D. Hygiène hospitalière",
      question: "Les équipements et surfaces de travail sont-ils désinfectés régulièrement ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "D. Hygiène hospitalière",
      question: "Les instruments médicaux sont-ils stérilisés ou désinfectés selon leur niveau de risque ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Des affiches explicatives sur le tri et l'hygiène sont-elles présentes dans le service ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Êtes-vous informé des protocoles officiels tunisiens concernant les déchets hospitaliers ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Le service dispose-t-il d'un plan d'action en cas de non-conformité ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Avez-vous déjà participé à une enquête ou audit sur la gestion des déchets ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Les patients sont-ils parfois sensibilisés aux règles d'hygiène ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Des réunions de retour d'expérience sur les incidents liés aux déchets sont-elles organisées ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Le service collabore-t-il avec une entreprise spécialisée pour l'élimination des déchets ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Les déchets chimiques et pharmaceutiques sont-ils gérés séparément ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Les déchets radioactifs (si présents) suivent-ils un circuit spécifique ?",
      options: ["Oui", "Non", "Je ne sais pas"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "La traçabilité des déchets (date, poids, filière) est-elle assurée ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Des contrôles externes (inspection, ministère, hygiène) sont-ils réalisés régulièrement ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "E. Communication et amélioration",
      question: "Pensez-vous que la gestion des déchets dans votre service est globalement satisfaisante ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "F. Gestion spécifique des déchets",
      question: "Les déchets alimentaires de la cuisine hospitalière suivent-ils un circuit séparé ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "F. Gestion spécifique des déchets",
      question: "Les déchets médicamenteux périmés sont-ils récupérés par une filière spécialisée ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "F. Gestion spécifique des déchets",
      question: "Les ampoules de verre cassées sont-elles jetées dans un contenant spécifique ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "F. Gestion spécifique des déchets",
      question: "Les déchets anatomiques (tissus, organes) suivent-ils une filière adaptée (incinération spécialisée) ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "F. Gestion spécifique des déchets",
      question: "Les déchets radioactifs (scintigraphie, radiothérapie) sont-ils stockés selon les normes de radioprotection ?",
      options: ["Oui", "Non", "Je ne sais pas"],
      correctAnswer: 0
    },
    {
      category: "G. Transport et stockage",
      question: "Les sacs de déchets sont-ils transportés dans des chariots fermés et nettoyés régulièrement ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "G. Transport et stockage",
      question: "Les locaux de stockage des déchets sont-ils ventilés et désinfectés ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "G. Transport et stockage",
      question: "Les déchets sont-ils collectés selon une fréquence régulière (ex : 1 fois/jour) ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "G. Transport et stockage",
      question: "Les circuits de transport des déchets évitent-ils les zones propres (cuisine, pharmacie) ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "G. Transport et stockage",
      question: "Les agents de collecte sont-ils formés aux risques biologiques ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "H. Suivi, contrôle et traçabilité",
      question: "Existe-t-il un registre de suivi de la quantité des DASRI produits ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "H. Suivi, contrôle et traçabilité",
      question: "Les bordereaux de suivi des déchets sont-ils remplis correctement et archivés ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "H. Suivi, contrôle et traçabilité",
      question: "Les audits internes sont-ils réalisés au moins une fois par an ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "H. Suivi, contrôle et traçabilité",
      question: "Les résultats des audits sont-ils communiqués au personnel ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    },
    {
      category: "H. Suivi, contrôle et traçabilité",
      question: "Des actions correctives sont-elles mises en place suite aux non-conformités ?",
      options: ["Oui", "Non"],
      correctAnswer: 0
    }
  ];

  const handleAnswerClick = (optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);

    if (optionIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
      // Sauvegarder le résultat automatiquement
      if (userEmail) {
        saveQcmResult();
      }
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setShowCorrection(false);
    setShowHistory(false);
    setAnswers(Array(50).fill(null));
  };

  const goToQuestion = (questionIndex) => {
    setCurrentQuestion(questionIndex);
  };

  const showCorrectionSection = () => {
    setShowCorrection(true);
  };

  const showHistorySection = () => {
    setShowHistory(true);
    setShowCorrection(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="qcm-page">
      {/* En-tête avec image de fond */}
      <div 
        className="page-header"
        style={{ backgroundImage: `url(${fond})` }}
      >
        <div className="header-overlay">
          <h1>Questionnaire - Gestion des déchets hospitaliers & Hygiène hospitalière</h1>
          <p>Testez vos connaissances en gestion des déchets et hygiène hospitalière (50 questions)</p>
          
          {userEmail && (
            <div className="history-button-container">
              <button className="history-btn" onClick={showHistorySection}>
                📊 Historique de mes QCM
              </button>
            </div>
          )}
        </div>
      </div>
      
      <div className="qcm-container">
        {showHistory ? (
          <div className="history-section">
            <h2>📊 Historique de mes résultats QCM</h2>
            <div className="history-stats">
              <p>Nombre total de tentatives: <strong>{qcmHistory.length}</strong></p>
            </div>
            
            {qcmHistory.length === 0 ? (
              <div className="no-history">
                <p>Aucun résultat QCM trouvé.</p>
                <button onClick={() => setShowHistory(false)}>
                  Retour au questionnaire
                </button>
              </div>
            ) : (
              <>
                <div className="history-grid">
                  {qcmHistory.map((result, index) => (
                    <div key={result._id} className="history-card">
                      <div className="history-header">
                        <span className="attempt-number">Tentative #{qcmHistory.length - index}</span>
                        <span className="attempt-date">{formatDate(result.date)}</span>
                      </div>
                      <div className="history-score">
                        <div className="score-circle-small">
                          <span className="score-main">{result.score}</span>
                          <span className="score-total">/ {result.totalQuestions}</span>
                        </div>
                        <div className="score-percentage">{result.percentage}%</div>
                      </div>
                      <div className="history-details">
                        <button 
                          className="details-btn"
                          onClick={() => {
                            setShowHistory(false);
                            setShowScore(true);
                            setShowCorrection(true);
                          }}
                        >
                          Voir les détails
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="history-actions">
                  <button onClick={() => setShowHistory(false)}>
                    Retour au questionnaire
                  </button>
                </div>
              </>
            )}
          </div>
        ) : showScore ? (
          <>
            <div className="score-section">
              <h2>Quiz Terminé !</h2>
              <div className="score-circle">
                <div className="score-main">{score}</div>
                <div className="score-total">/ {questions.length}</div>
              </div>
              <div className="score-details">
                <p>Pourcentage: <strong>{((score / questions.length) * 100).toFixed(1)}%</strong></p>
                <p className="score-message">
                  {score >= 40 ? "🎉 Excellent !" : 
                   score >= 30 ? "👍 Bon résultat !" : 
                   score >= 20 ? "📊 Résultat moyen." : 
                   "💡 Des progrès sont nécessaires."}
                </p>
              </div>
              <div className="score-buttons">
                <button className="btn-primary" onClick={restartQuiz}>
                  Recommencer le questionnaire
                </button>
                <button className="btn-secondary" onClick={showCorrectionSection}>
                  Voir le corrigé
                </button>
                {userEmail && (
                  <button className="btn-tertiary" onClick={showHistorySection}>
                    Voir l'historique
                  </button>
                )}
              </div>
            </div>

            {showCorrection && (
              <div className="correction-section">
                <h2>📋 Corrigé du QCM</h2>
                <div className="correction-grid">
                  {questions.map((q, index) => (
                    <div key={index} className="correction-item">
                      <div className="correction-question">
                        <strong>Question {index + 1} :</strong> {q.question}
                      </div>
                      <div className="correction-answer">
                        ✅ <strong>Réponse correcte:</strong> {q.options[q.correctAnswer]}
                      </div>
                      <div className={`correction-user-answer ${
                        answers[index] === q.correctAnswer ? 'correct' : 'incorrect'
                      }`}>
                        {answers[index] !== null ? (
                          <>
                            <strong>Votre réponse:</strong> {q.options[answers[index]]} 
                            {answers[index] === q.correctAnswer ? ' ✓' : ' ✗'}
                          </>
                        ) : (
                          "❌ Non répondue"
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="question-section">
            <div className="progress-bar">
              <div 
                className="progress" 
                style={{width: `${((currentQuestion + 1) / questions.length) * 100}%`}}
              ></div>
            </div>
            
            <div className="question-header">
              <span className="category">{questions[currentQuestion].category}</span>
              <span className="question-count">Question {currentQuestion + 1}/{questions.length}</span>
            </div>
            
            <h2>{questions[currentQuestion].question}</h2>
            
            <div className="options">
              {questions[currentQuestion].options.map((option, index) => (
                <button 
                  key={index} 
                  onClick={() => handleAnswerClick(index)}
                  className={`option-btn ${answers[currentQuestion] === index ? "selected" : ""}`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="navigation">
              <div className="nav-buttons">
                <button 
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                  className="nav-btn"
                >
                  ← Précédent
                </button>
                <button 
                  onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
                  disabled={currentQuestion === questions.length - 1}
                  className="nav-btn"
                >
                  Suivant →
                </button>
              </div>
              
              <div className="question-grid">
                {questions.map((_, index) => (
                  <button
                    key={index}
                    className={`mini-btn ${index === currentQuestion ? "current" : ""} ${
                      answers[index] !== null ? "answered" : ""
                    }`}
                    onClick={() => goToQuestion(index)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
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

export default Qcm;