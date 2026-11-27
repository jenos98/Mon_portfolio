import React, { useState } from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  GraduationCap, 
  Rocket, 
  Briefcase, 
  Code, 
  CheckCircle, 
  Clock, 
  Github, 
  Linkedin, 
  ExternalLink, 
  FileDown, 
  Send, 
  Mail, 
  Bot, 
  TrendingUp, 
  Globe, 
  Cpu, 
  Terminal, 
  Radio, 
  Mic, 
  MessageSquareQuote,
  AlertTriangle,
  Target,
  Workflow,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Layers,
  Eye,
  Sliders,
  Play
} from 'lucide-react';
import { PROFILE_DATA, PROJECTS_DATA } from '../data/worldData';
import { sound } from '../utils/audio';

export default function StepViews({ 
  currentStepIndex, 
  onNextStep, 
  onPrevStep, 
  onGoToStep, 
  selectedProjectId, 
  onSelectProject,
  onOpenCvModal 
}) {
  // Navigation interne pour À Propos (onglets de profil)
  const [activeAboutTab, setActiveAboutTab] = useState('formation');

  // Navigation interne pour Compétences (sélection de catégorie)
  const [selectedSkillCategoryId, setSelectedSkillCategoryId] = useState(null);

  // Navigation interne pour Projets (onglets de dossier technique)
  const [activeProjectTab, setActiveProjectTab] = useState('overview');

  // État local pour le simulateur MONARC (NLP)
  const [monarcInput, setMonarcInput] = useState('');
  const [monarcLog, setMonarcLog] = useState('Bonjour ! Je suis MONARC, assistant IA à inférence locale. Que souhaitez-vous analyser ?');
  const [isMonarcThinking, setIsMonarcThinking] = useState(false);

  // État local pour le simulateur IoT
  const [telemetryLogs, setTelemetryLogs] = useState([
    '[BOOT] Microcontrôleur ESP32 opérationnel (240MHz)',
    '[SENSORS] Capteur ultrason HC-SR04: distance=28cm',
    '[MQTT] Broker connecté -> /robot/telemetry (TLS)',
    '[STATUS] Système prêt pour acquisition'
  ]);
  const [isSimulatingTelemetry, setIsSimulatingTelemetry] = useState(false);

  // État local pour le simulateur Caisse
  const [caisseSolde, setCaisseSolde] = useState(350);
  const [caisseHistorique, setCaisseHistorique] = useState([
    { type: 'entree', motif: 'Vente directe paire sneakers', montant: '+85 €', date: 'Aujourd\'hui 10:14' },
    { type: 'sortie', motif: 'Achat consommables magasin', montant: '-35 €', date: 'Aujourd\'hui 09:30' },
    { type: 'entree', motif: 'Encaissement client #1042', montant: '+120 €', date: 'Hier 16:45' }
  ]);

  // État local pour le simulateur Gestion Scolaire
  const [simulatedReceipt, setSimulatedReceipt] = useState(null);

  const handleSimulateCaisseAction = (type) => {
    sound.playUiClick();
    const montant = type === 'entree' ? 45 : 20;
    const motif = type === 'entree' ? 'Paiement comptant client' : 'Frais de transport / Fournitures';
    const newSolde = type === 'entree' ? caisseSolde + montant : Math.max(0, caisseSolde - montant);
    setCaisseSolde(newSolde);
    setCaisseHistorique(prev => [
      {
        type,
        motif,
        montant: type === 'entree' ? `+${montant} €` : `-${montant} €`,
        date: 'À l\'instant'
      },
      ...prev.slice(0, 3)
    ]);
  };

  const handleGenerateSchoolReceipt = () => {
    sound.playUiClick();
    setSimulatedReceipt({
      numRecu: `REC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      eleve: "Marc Kabasele (Promotion Bac 2 Génie Info)",
      motif: "Frais académiques Semestre 1",
      montant: "250.00 USD",
      statut: "Validé & Archivé PostgreSQL",
      pdf: "gestion-scolaire-recu.pdf (Généré via Apache PDFBox)"
    });
  };

  // État local pour le formulaire de contact
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSuccess, setContactSuccess] = useState(false);

  const activeProject = PROJECTS_DATA.find(p => p.id === selectedProjectId) || PROJECTS_DATA[0];

  const handleMonarcSubmit = (e) => {
    e.preventDefault();
    if (!monarcInput.trim()) return;

    sound.playUiClick();
    setIsMonarcThinking(true);
    const text = monarcInput;
    setMonarcInput('');

    setTimeout(() => {
      setIsMonarcThinking(false);
      sound.playUiClick();
      setMonarcLog(`[MONARC Ollama] Requête analysée : "${text}". Intention comprise et action planifiée avec succès.`);
    }, 500);
  };

  const handleSimulateTelemetry = () => {
    setIsSimulatingTelemetry(true);
    sound.playUiClick();
    setTimeout(() => {
      const dist = (12 + Math.random() * 45).toFixed(0);
      const temp = (21 + Math.random() * 3.5).toFixed(1);
      const newLog = `[TELEMETRY] Sensor BME280: ${temp}°C | Distance: ${dist}cm | Firmware C++ OK`;
      setTelemetryLogs(prev => [...prev.slice(-4), newLog]);
      setIsSimulatingTelemetry(false);
    }, 400);
  };

  const handleSimulateTradeSignal = () => {
    sound.playUiClick();
    const assets = ['BTC/USDT', 'ETH/USDT', 'EUR/USD', 'AAPL'];
    const asset = assets[Math.floor(Math.random() * assets.length)];
    const rsi = (35 + Math.random() * 40).toFixed(1);
    const proba = (72 + Math.random() * 22).toFixed(0);
    const signal = Math.random() > 0.5 ? 'ACHAT (LONG)' : 'VENTE (SHORT)';
    setSimulatedSignal({
      asset,
      rsi,
      proba: `${proba}%`,
      decision: signal,
      riskReward: '1 : 2.5'
    });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    sound.playUiClick();
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactForm({ name: '', email: '', message: '' });
    }, 4500);
  };

  const selectedSkillCategory = (PROFILE_DATA.skillsCategories || []).find(
    c => c.id === selectedSkillCategoryId
  );

  return (
    <div className="step-view-wrapper">
      {/* =========================================================================
          ZONE 1 — ACCUEIL
         ========================================================================= */}
      {currentStepIndex === 0 && (
        <section className="step-content step-home animate-fade-in">
          <div className="home-hero-card">
            <div className="hero-status-pill">
              <span className="pulsing-dot" />
              <span>{PROFILE_DATA.identity.status}</span>
            </div>

            <h1 className="hero-title">{PROFILE_DATA.identity.name}</h1>
            <h2 className="hero-role">{PROFILE_DATA.identity.title}</h2>
            
            <p className="hero-punchline">
              {PROFILE_DATA.identity.punchline}
            </p>

            <p className="hero-description">
              Bienvenue dans mon portfolio interactif. Explorez mon univers d'ingénierie logicielle, d'intelligence artificielle et de systèmes embarqués le long de ce parcours forestier continu.
            </p>

            <div className="hero-actions-row">
              <button className="btn-hero-primary" onClick={onNextStep}>
                <span>Découvrir la suite du sentier</span>
                <ArrowRight size={16} />
              </button>

              <button className="btn-hero-secondary" onClick={onOpenCvModal}>
                <FileDown size={16} />
                <span>Consulter mon CV complet (2D)</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          ZONE 2 — À PROPOS (PRÉSENTATION PERSONNELLE & VISION)
         ========================================================================= */}
      {currentStepIndex === 1 && (
        <section className="step-content step-about animate-fade-in">
          <div className="content-card-panel">
            <div className="card-header-badge">
              <GraduationCap size={15} color="#10b981" />
              <span>Pavillon À Propos · Profil & Philosophie d'Ingénierie</span>
            </div>

            <h2 className="panel-title">Profil & Parcours Académique</h2>
            <p className="panel-subtitle">
              Étudiant en 3ème année de bachelier en Génie Informatique, spécialisé dans l'intelligence artificielle, l'architecture logicielle et les systèmes intelligents.
            </p>

            {/* Navigation par onglets thématiques */}
            <div className="about-tabs-row">
              <button 
                className={`about-tab-btn ${activeAboutTab === 'formation' ? 'active' : ''}`}
                onClick={() => { sound.playUiClick(); setActiveAboutTab('formation'); }}
              >
                <GraduationCap size={15} />
                <span>Formation & Profil</span>
              </button>
              <button 
                className={`about-tab-btn ${activeAboutTab === 'vision' ? 'active' : ''}`}
                onClick={() => { sound.playUiClick(); setActiveAboutTab('vision'); }}
              >
                <Rocket size={15} />
                <span>Vision & Ambitions</span>
              </button>
              <button 
                className={`about-tab-btn ${activeAboutTab === 'domaines' ? 'active' : ''}`}
                onClick={() => { sound.playUiClick(); setActiveAboutTab('domaines'); }}
              >
                <Layers size={15} />
                <span>Piliers d'Ingénierie</span>
              </button>
            </div>

            {/* Contenu onglet 1 : Formation & Profil */}
            {activeAboutTab === 'formation' && (
              <div className="about-tab-content animate-fade-in">
                <div className="profile-highlights-grid">
                  <div className="highlight-pill-card">
                    <span className="pill-kicker">Statut actuel</span>
                    <strong>Bachelier Génie Informatique (3ème année)</strong>
                    <p>Fondations mathématiques, algorithmiques, architecture des processeurs et ingénierie logicielle.</p>
                  </div>
                  <div className="highlight-pill-card">
                    <span className="pill-kicker">Conviction centrale</span>
                    <strong>Utilité & Valeur réelle</strong>
                    <p>La technologie ne doit pas exister pour elle-même, mais résoudre un besoin et simplifier des processus.</p>
                  </div>
                  <div className="highlight-pill-card">
                    <span className="pill-kicker">Méthodologie</span>
                    <strong>Conception Modulaire & Rigueur</strong>
                    <p>Découpage en couches, typage, tests unitaires et intégration sans sur-ingénierie inutile.</p>
                  </div>
                </div>

                <div className="about-text-flow">
                  <p>
                    Au fil de mon parcours, j'ai développé un intérêt marqué pour la programmation système, l'intelligence artificielle, le Machine Learning, l'Internet des objets (IoT) et l'automatisation de processus.
                  </p>
                  <p>
                    Je travaille quotidiennement avec Python, Java, C++, JavaScript ainsi que les bases de données relationnelles et les conteneurs Docker pour transformer des idées en logiciels robustes et déployables.
                  </p>
                </div>
              </div>
            )}

            {/* Contenu onglet 2 : Vision & Ambitions */}
            {activeAboutTab === 'vision' && (
              <div className="about-tab-content animate-fade-in">
                <div className="vision-highlight-box">
                  <div className="vision-header">
                    <Rocket size={16} color="#f59e0b" />
                    <strong>Vision de l'Informatique</strong>
                  </div>
                  <p>
                    Je considère l'informatique comme une discipline d'ingénierie où la curiosité, la rigueur mathématique et la créativité architecturale se rejoignent. Je souhaite dépasser le développement d'applications standard pour concevoir des systèmes capables de percevoir leur environnement, d'apprendre de leurs observations, de décider et d'agir de façon autonome.
                  </p>
                  <div className="tagline-quote">
                    « {PROFILE_DATA.identity.tagline} »
                  </div>
                </div>

                <div className="longterm-ambition-box">
                  <h4>Ambitions à Long Terme</h4>
                  <p>
                    Contribuer à la recherche et au développement de systèmes d'intelligence artificielle autonomes et à la robotique mobile de pointe, tout en maintenant un standard élevé de qualité logicielle et de sécurité.
                  </p>
                </div>
              </div>
            )}

            {/* Contenu onglet 3 : Piliers d'Ingénierie */}
            {activeAboutTab === 'domaines' && (
              <div className="about-tab-content animate-fade-in">
                <div className="domains-cards-grid">
                  {PROFILE_DATA.domains.map((dom, i) => (
                    <div key={i} className="domain-card-item">
                      <div className="domain-icon-dot" />
                      <h4>{dom.title}</h4>
                      <p>{dom.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="step-panel-footer">
              <button className="btn-step-next" onClick={onNextStep}>
                <span>Reprendre le sentier vers : Compétences</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          ZONE 3 — COMPÉTENCES (CONSULTATION PAR CATÉGORIES INTERACTIVES)
         ========================================================================= */}
      {currentStepIndex === 2 && (
        <section className="step-content step-skills animate-fade-in">
          <div className="content-card-panel skills-panel">
            <div className="card-header-badge">
              <Code size={15} color="#8b5cf6" />
              <span>Clairière des Savoir-Faire · Consultation par Catégories</span>
            </div>

            <h2 className="panel-title">Compétences Techniques Réelles</h2>
            <p className="panel-subtitle">
              Sélectionnez une catégorie technique pour découvrir les technologies réelles que je pratique, avec une distinction stricte des niveaux de maîtrise (aucun pourcentage arbitraire).
            </p>

            {/* 1. VUE PRINCIPALE : LES 7 CATÉGORIES SOUS FORME DE CARTES CLICQUABLES */}
            {!selectedSkillCategory && (
              <div className="skills-categories-grid animate-fade-in">
                {(PROFILE_DATA.skillsCategories || []).map((cat) => (
                  <div 
                    key={cat.id} 
                    className="skill-cat-interactive-card"
                    onClick={() => {
                      sound.playUiClick();
                      setSelectedSkillCategoryId(cat.id);
                    }}
                    style={{ '--accent-color': cat.accentColor }}
                  >
                    <div className="cat-card-header">
                      <div className="cat-icon-badge" style={{ backgroundColor: `${cat.accentColor}20`, color: cat.accentColor }}>
                        <Code size={18} />
                      </div>
                      <span className="cat-arrow-hint">
                        <span>Explorer</span>
                        <ChevronRight size={15} />
                      </span>
                    </div>

                    <h4 className="cat-card-title">{cat.title}</h4>
                    <p className="cat-card-subtitle">{cat.subtitle}</p>

                    <div className="cat-tech-preview">
                      <span className="preview-pill mastered">{cat.mastered.length} maîtrisées</span>
                      <span className="preview-pill practiced">{cat.practiced.length} en projet</span>
                      <span className="preview-pill learning">{cat.learning.length} en cours</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 2. VUE DÉTAILLÉE : CONSULTATION D'UNE CATÉGORIE SPÉCIFIQUE */}
            {selectedSkillCategory && (
              <div className="skill-category-drilldown animate-fade-in">
                <div className="drilldown-header-bar">
                  <button 
                    className="btn-back-categories"
                    onClick={() => {
                      sound.playUiClick();
                      setSelectedSkillCategoryId(null);
                    }}
                  >
                    <ArrowLeft size={15} />
                    <span>Toutes les catégories</span>
                  </button>

                  <div className="drilldown-title-box">
                    <span className="drilldown-tag" style={{ borderColor: selectedSkillCategory.accentColor, color: selectedSkillCategory.accentColor }}>
                      Catégorie Spécifique
                    </span>
                    <h3>{selectedSkillCategory.title}</h3>
                    <p>{selectedSkillCategory.subtitle}</p>
                  </div>
                </div>

                <div className="drilldown-levels-stack">
                  {/* Niveau 1 : Technologies maîtrisées */}
                  <div className="level-block-card mastered">
                    <div className="level-block-header">
                      <div className="level-badge mastered">
                        <CheckCircle size={14} />
                        <span>1. Technologies maîtrisées (Projets complets & bases solides)</span>
                      </div>
                    </div>
                    <div className="tech-items-grid">
                      {selectedSkillCategory.mastered.map((item, idx) => (
                        <div key={idx} className="tech-item-card">
                          <strong className="tech-item-name">{item.name}</strong>
                          <p className="tech-item-context">{item.context}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Niveau 2 : Technologies pratiquées dans des projets */}
                  <div className="level-block-card practiced">
                    <div className="level-block-header">
                      <div className="level-badge practiced">
                        <Workflow size={14} />
                        <span>2. Technologies pratiquées en projet (Expérience concrète)</span>
                      </div>
                    </div>
                    <div className="tech-items-grid">
                      {selectedSkillCategory.practiced.map((item, idx) => (
                        <div key={idx} className="tech-item-card">
                          <strong className="tech-item-name">{item.name}</strong>
                          <p className="tech-item-context">{item.context}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Niveau 3 : Technologies en cours d'apprentissage */}
                  <div className="level-block-card learning">
                    <div className="level-block-header">
                      <div className="level-badge learning">
                        <Clock size={14} />
                        <span>3. En cours d'apprentissage & perfectionnement actif</span>
                      </div>
                    </div>
                    <div className="tech-items-grid">
                      {selectedSkillCategory.learning.map((item, idx) => (
                        <div key={idx} className="tech-item-card">
                          <strong className="tech-item-name">{item.name}</strong>
                          <p className="tech-item-context">{item.context}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="step-panel-footer">
              <button className="btn-step-next" onClick={onNextStep}>
                <span>Reprendre le sentier vers : Projets</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          ZONE 4 — PROJETS (IMMEUBLE À ÉTAGES & DOSSIERS TECHNIQUES DÉTAILLÉS)
         ========================================================================= */}
      {currentStepIndex === 3 && (
        <section className="step-content step-projects animate-fade-in">
          <div className="projects-tower-container">
            {/* SÉLECTEUR D'ÉTAGE DE L'IMMEUBLE (ASCENSEUR INTERACTIF) */}
            <div className="tower-elevator-bar">
              <div className="elevator-roof-label">
                <span className="tower-icon">🏢</span>
                <span>Immeuble des Réalisations</span>
              </div>

              <div className="floors-buttons-stack">
                {[...PROJECTS_DATA].reverse().map((proj) => {
                  const isCurrent = proj.id === activeProject.id;
                  return (
                    <button
                      key={proj.id}
                      className={`floor-btn ${isCurrent ? 'active' : ''}`}
                      onClick={() => {
                        sound.playUiClick();
                        onSelectProject(proj.id);
                        setActiveProjectTab('overview');
                      }}
                      style={{ '--floor-accent': proj.accentColor }}
                    >
                      <span className="floor-badge-num">{proj.floorLabel}</span>
                      <div className="floor-info-box">
                        <span className="floor-proj-title">{proj.name}</span>
                        <span className="floor-proj-category">{proj.category}</span>
                      </div>
                      {isCurrent && <span className="floor-current-indicator">Étage actif</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* DOSSIER TECHNIQUE D'INGÉNIERIE DE L'ÉTAGE SÉLECTIONNÉ */}
            <div className="project-technical-dossier">
              {/* En-tête du dossier */}
              <div className="dossier-topbar">
                <div className="dossier-id-box">
                  <div className="dossier-floor-tag" style={{ borderColor: activeProject.accentColor, color: activeProject.accentColor }}>
                    {activeProject.floorName} ({activeProject.floorLabel})
                  </div>
                  <h3 className="dossier-main-title">{activeProject.name}</h3>
                  <span className="dossier-status-pill">{activeProject.status}</span>
                </div>

                {activeProject.github && (
                  <a 
                    href={activeProject.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn-github-dossier"
                    title="Consulter le code source vérifié sur GitHub"
                  >
                    <Github size={16} />
                    <span>Dépôt GitHub</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>

              <p className="dossier-summary-intro">{activeProject.summary}</p>

              {/* Onglets de consultation du dossier technique */}
              <div className="dossier-tabs-nav">
                <button 
                  className={`dossier-tab-btn ${activeProjectTab === 'overview' ? 'active' : ''}`}
                  onClick={() => { sound.playUiClick(); setActiveProjectTab('overview'); }}
                >
                  <Target size={14} />
                  <span>1. Problématique & Objectifs</span>
                </button>
                <button 
                  className={`dossier-tab-btn ${activeProjectTab === 'architecture' ? 'active' : ''}`}
                  onClick={() => { sound.playUiClick(); setActiveProjectTab('architecture'); }}
                >
                  <Workflow size={14} />
                  <span>2. Architecture & Technologies</span>
                </button>
                <button 
                  className={`dossier-tab-btn ${activeProjectTab === 'features' ? 'active' : ''}`}
                  onClick={() => { sound.playUiClick(); setActiveProjectTab('features'); }}
                >
                  <CheckCircle2 size={14} />
                  <span>3. Fonctionnalités & Défis</span>
                </button>
                <button 
                  className={`dossier-tab-btn ${activeProjectTab === 'demo' ? 'active' : ''}`}
                  onClick={() => { sound.playUiClick(); setActiveProjectTab('demo'); }}
                >
                  <Play size={14} />
                  <span>4. Démonstration Interactive</span>
                </button>
              </div>

              {/* Contenu onglet 1 : Problématique & Objectifs */}
              {activeProjectTab === 'overview' && (
                <div className="dossier-tab-body animate-fade-in">
                  <div className="dossier-two-cols">
                    <div className="dossier-spec-card">
                      <div className="dossier-spec-title">
                        <AlertTriangle size={15} color="#f59e0b" />
                        <span>Problème auquel le projet répond</span>
                      </div>
                      <p>{activeProject.problem}</p>
                    </div>

                    <div className="dossier-spec-card">
                      <div className="dossier-spec-title">
                        <Target size={15} color="#38bdf8" />
                        <span>Objectifs d'ingénierie visés</span>
                      </div>
                      <p>{activeProject.objectives}</p>
                    </div>
                  </div>

                  <div className="dossier-meta-card">
                    <span className="meta-label">Domaine d'application :</span>
                    <strong>{activeProject.domain}</strong>
                    <span className="meta-sep">·</span>
                    <span className="meta-label">État réel vérifié :</span>
                    <span className="meta-status">{activeProject.status}</span>
                  </div>
                </div>
              )}

              {/* Contenu onglet 2 : Architecture & Technologies */}
              {activeProjectTab === 'architecture' && (
                <div className="dossier-tab-body animate-fade-in">
                  <div className="dossier-section-block">
                    <h4 className="section-block-title">
                      <Code size={15} color="#38bdf8" />
                      Technologies réellement utilisées
                    </h4>
                    <div className="tech-badges-flow">
                      {activeProject.technologies.map((t, idx) => (
                        <span key={idx} className="tech-badge-item">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="dossier-section-block">
                    <h4 className="section-block-title">
                      <Workflow size={15} color="#10b981" />
                      Architecture technique & découpage
                    </h4>
                    <p className="architecture-description-p">{activeProject.architecture}</p>
                  </div>

                  {activeProject.devOrganization && (
                    <div className="dossier-section-block">
                      <h4 className="section-block-title">
                        <Layers size={15} color="#8b5cf6" />
                        Organisation du développement
                      </h4>
                      <p className="architecture-description-p">{activeProject.devOrganization}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Contenu onglet 3 : Fonctionnalités & Défis */}
              {activeProjectTab === 'features' && (
                <div className="dossier-tab-body animate-fade-in">
                  <div className="dossier-section-block">
                    <h4 className="section-block-title">
                      <CheckCircle2 size={15} color="#10b981" />
                      Fonctionnalités principales implémentées
                    </h4>
                    <ul className="dossier-features-grid">
                      {activeProject.features.map((feat, idx) => (
                        <li key={idx}>
                          <span className="check-bullet">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="dossier-section-block">
                    <h4 className="section-block-title">
                      <AlertTriangle size={15} color="#ec4899" />
                      Défis d'ingénierie rencontrés & solutions apportées
                    </h4>
                    <p className="challenges-description-p">{activeProject.challenges}</p>
                  </div>
                </div>
              )}

              {/* Contenu onglet 4 : Démonstration Interactive */}
              {activeProjectTab === 'demo' && (
                <div className="dossier-tab-body animate-fade-in">
                  {/* 1. Simulateur MONARC (NLP, LLM & Voice) */}
                  {activeProject.id === 'monarc' && (
                    <div className="interactive-demo-panel">
                      <div className="demo-header">
                        <Bot size={16} color="#c084fc" />
                        <span>Console MONARC2026 (Orchestrateur Whisper, Gemini & Ollama)</span>
                      </div>
                      <div className="monarc-output-speech">
                        <MessageSquareQuote size={15} color="#c084fc" />
                        <p>{isMonarcThinking ? "Traitement par l'agent MONARC en cours..." : monarcLog}</p>
                      </div>
                      <form onSubmit={handleMonarcSubmit} className="monarc-form-inline">
                        <input 
                          type="text" 
                          placeholder="Commande vocale ou texte (ex: 'Qui est Jenos ?' ou 'Active la détection YOLO')"
                          value={monarcInput}
                          onChange={(e) => setMonarcInput(e.target.value)}
                        />
                        <button type="submit" disabled={isMonarcThinking}>
                          <Mic size={14} />
                          <span>Interagir</span>
                        </button>
                      </form>
                    </div>
                  )}

                  {/* 2. Simulateur Gestion Scolaire (Java 21 / PostgreSQL / PDFBox) */}
                  {activeProject.id === 'gestion-ecole' && (
                    <div className="interactive-demo-panel">
                      <div className="demo-header">
                        <GraduationCap size={16} color="#3b82f6" />
                        <span>Simulateur Transactionnel Scolaire (Émission de Reçu PDF)</span>
                        <button className="btn-trigger-telemetry" onClick={handleGenerateSchoolReceipt}>
                          <Sparkles size={13} />
                          <span>Générer Reçu de Caisse</span>
                        </button>
                      </div>
                      {simulatedReceipt ? (
                        <div className="signal-result-card animate-fade-in" style={{ borderColor: 'rgba(59, 130, 246, 0.4)' }}>
                          <div className="signal-row">
                            <span>Numéro de quittance :</span>
                            <strong>{simulatedReceipt.numRecu}</strong>
                          </div>
                          <div className="signal-row">
                            <span>Élève concerné :</span>
                            <span>{simulatedReceipt.eleve}</span>
                          </div>
                          <div className="signal-row">
                            <span>Motif & Frais :</span>
                            <span>{simulatedReceipt.motif}</span>
                          </div>
                          <div className="signal-row">
                            <span>Montant perçu :</span>
                            <span className="prob-highlight">{simulatedReceipt.montant}</span>
                          </div>
                          <div className="signal-row">
                            <span>Persistance & Livrable :</span>
                            <strong className="decision-tag" style={{ background: '#3b82f6', color: '#fff' }}>{simulatedReceipt.pdf}</strong>
                          </div>
                        </div>
                      ) : (
                        <p className="signal-idle-text">Cliquez sur « Générer Reçu de Caisse » pour tester le flux comptable transactionnel sous Java/PostgreSQL.</p>
                      )}
                    </div>
                  )}

                  {/* 3. Simulateur MonExamen (Validation pédagogique & RBAC) */}
                  {activeProject.id === 'monexamen' && (
                    <div className="interactive-demo-panel">
                      <div className="demo-header">
                        <Workflow size={16} color="#38bdf8" />
                        <span>Circuit de Validation Académique & Mapping Normalisé</span>
                      </div>
                      <div className="workflow-steps-diagram">
                        <div className="workflow-step-node">
                          <span className="step-role">Enseignant / Admin</span>
                          <span className="step-action">Dépôt sujet (examen/interro)</span>
                        </div>
                        <span className="workflow-arrow">→</span>
                        <div className="workflow-step-node">
                          <span className="step-role">Backend Flask / MySQL</span>
                          <span className="step-action">Normalisation canonique & mapping</span>
                        </div>
                        <span className="workflow-arrow">→</span>
                        <div className="workflow-step-node">
                          <span className="step-role">Super Admin</span>
                          <span className="step-action">Validation & publication</span>
                        </div>
                        <span className="workflow-arrow">→</span>
                        <div className="workflow-step-node">
                          <span className="step-role">Étudiants</span>
                          <span className="step-action">Consultation sécurisée</span>
                        </div>
                      </div>
                      <p className="workflow-note">
                        Contrôle d'accès par rôles (RBAC), hachage bcrypt des mots de passe et conteneurisation Nginx/Flask/MySQL sous Docker.
                      </p>
                    </div>
                  )}

                  {/* 4. Simulateur Caisse (Gestion financière & Calcul dynamique) */}
                  {activeProject.id === 'caisse' && (
                    <div className="interactive-demo-panel">
                      <div className="demo-header">
                        <TrendingUp size={16} color="#10b981" />
                        <span>Simulateur de Caisse Interactive (Calcul de Solde en Direct)</span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button className="btn-trigger-telemetry" onClick={() => handleSimulateCaisseAction('entree')}>
                            <span>+ Encaissement</span>
                          </button>
                          <button className="btn-trigger-telemetry" style={{ background: '#b91c1c' }} onClick={() => handleSimulateCaisseAction('sortie')}>
                            <span>- Décaissement</span>
                          </button>
                        </div>
                      </div>
                      <div className="caisse-balance-card animate-fade-in">
                        <div className="balance-headline">
                          <span>Solde actuel de caisse :</span>
                          <strong className="balance-amount">{caisseSolde} €</strong>
                        </div>
                        <div className="caisse-history-list">
                          {caisseHistorique.map((op, i) => (
                            <div key={i} className="caisse-history-item">
                              <span className={`op-badge ${op.type}`}>{op.type === 'entree' ? 'Entrée' : 'Sortie'}</span>
                              <span className="op-motif">{op.motif}</span>
                              <span className="op-date">{op.date}</span>
                              <strong className={`op-amount ${op.type}`}>{op.montant}</strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 5. Simulateur Carte (Navigation cartographique & POI) */}
                  {activeProject.id === 'carte' && (
                    <div className="interactive-demo-panel">
                      <div className="demo-header">
                        <Globe size={16} color="#f59e0b" />
                        <span>Visualisation Cartographique & Gestionnaire d'État (store.js)</span>
                      </div>
                      <div className="carte-preview-box">
                        <div className="poi-row">
                          <span className="poi-tag">POI #1</span>
                          <strong>Campus Universitaire — Faculté des Sciences & Génie Informatique</strong>
                          <span className="poi-coord">Lat: -4.325 | Long: 15.312</span>
                        </div>
                        <div className="poi-row">
                          <span className="poi-tag">POI #2</span>
                          <strong>Centre d'Innovation Numérique & FabLab</strong>
                          <span className="poi-coord">Lat: -4.331 | Long: 15.318</span>
                        </div>
                        <div className="poi-row">
                          <span className="poi-tag">POI #3</span>
                          <strong>Station Météorologique & Capteurs IoT</strong>
                          <span className="poi-coord">Lat: -4.338 | Long: 15.305</span>
                        </div>
                      </div>
                      <p className="workflow-note">
                        Navigation par points d'intérêt avec synchronisation d'état via `store.js` et scripts utilitaires Python de nettoyage.
                      </p>
                    </div>
                  )}

                  {/* 6. Simulateur Site des Chaussures (Vitrine E-Commerce) */}
                  {activeProject.id === 'site-chaussures' && (
                    <div className="interactive-demo-panel">
                      <div className="demo-header">
                        <Sliders size={16} color="#ec4899" />
                        <span>Aperçu du Catalogue E-Commerce Responsive (Rayons & Produits)</span>
                      </div>
                      <div className="ecommerce-demo-grid">
                        <div className="shoe-item-card">
                          <span className="shoe-badge">Rayon Homme</span>
                          <strong>Sneakers Performance Pro</strong>
                          <span className="shoe-price">129.99 €</span>
                        </div>
                        <div className="shoe-item-card">
                          <span className="shoe-badge">Rayon Femme</span>
                          <strong>Urban Comfort Runner</strong>
                          <span className="shoe-price">114.50 €</span>
                        </div>
                        <div className="shoe-item-card">
                          <span className="shoe-badge">Collection Sport</span>
                          <strong>Trail Grip All-Terrain</strong>
                          <span className="shoe-price">145.00 €</span>
                        </div>
                      </div>
                      <p className="workflow-note">
                        Architecture multi-pages optimisée (`homme.html`, `femme.html`), génération de catalogue automatisée via scripts Python & JS.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          ZONE 5 — PARCOURS (CHRONOLOGIE ACADÉMIQUE)
         ========================================================================= */}
      {currentStepIndex === 4 && (
        <section className="step-content step-timeline animate-fade-in">
          <div className="content-card-panel">
            <div className="card-header-badge">
              <Calendar size={15} color="#ec4899" />
              <span>Allée des Jalons · Évolution & Formation Académique</span>
            </div>

            <h2 className="panel-title">Mon Parcours Académique</h2>
            <p className="panel-subtitle">
              Étapes clés de ma formation en Génie Informatique et progression vers l'ingénierie logicielle et l'intelligence artificielle.
            </p>

            <div className="timeline-vertical-flow">
              {PROFILE_DATA.timeline.map((step, idx) => (
                <div key={idx} className="timeline-node-card">
                  <div className="timeline-year-tag">{step.period}</div>
                  <div className="timeline-node-body">
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="step-panel-footer">
              <button className="btn-step-next" onClick={onNextStep}>
                <span>Reprendre le sentier vers : Cabine de Contact</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          ZONE 6 — CONTACT (CABINE TÉLÉPHONIQUE ROUGE & CV)
         ========================================================================= */}
      {currentStepIndex === 5 && (
        <section className="step-content step-contact animate-fade-in">
          <div className="content-card-panel contact-panel">
            <div className="card-header-badge">
              <Mail size={15} color="#ef4444" />
              <span>Cabine Téléphonique Rouge · Échange Direct & Téléchargement CV</span>
            </div>

            <h2 className="panel-title">Entrons en Contact</h2>
            <p className="panel-subtitle">
              Vous avez un projet innovant, une opportunité de stage ou souhaitez échanger sur l'ingénierie logicielle, l'IA et les systèmes embarqués ?
            </p>

            <div className="contact-two-columns">
              {/* Formulaire fonctionnel */}
              <div className="contact-form-side">
                {contactSuccess ? (
                  <div className="contact-alert-success">
                    <CheckCircle2 size={32} color="#10b981" />
                    <h4>Message envoyé avec succès !</h4>
                    <p>Merci pour votre prise de contact. Je vous répondrai dans les plus brefs délais.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="contact-inputs-group">
                    <div className="field-group">
                      <label>Votre Nom ou Entreprise :</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Ex: Entreprise Tech / Recruteur"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      />
                    </div>

                    <div className="field-group">
                      <label>Votre Adresse Email :</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="contact@entreprise.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      />
                    </div>

                    <div className="field-group">
                      <label>Votre Message ou Sujet :</label>
                      <textarea 
                        rows={4} 
                        required 
                        placeholder="Parlez-moi de votre besoin, mission ou collaboration..."
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      />
                    </div>

                    <button type="submit" className="btn-submit-contact">
                      <Send size={15} />
                      <span>Transmettre le message</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Coordonnées & Téléchargement CV */}
              <div className="contact-info-side">
                <div className="info-box-direct">
                  <Mail size={20} color="#ef4444" />
                  <div>
                    <span className="label-dim">Email direct :</span>
                    <strong className="value-bright">{PROFILE_DATA.identity.email}</strong>
                  </div>
                </div>

                <div className="social-buttons-column">
                  {PROFILE_DATA.identity.socials.map((s, idx) => (
                    <a 
                      key={idx} 
                      href={s.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="social-portal-btn"
                    >
                      {s.name === 'GitHub' ? <Github size={17} /> : <Linkedin size={17} />}
                      <span>Mon Profil {s.name}</span>
                      <ExternalLink size={13} className="ext-icon" />
                    </a>
                  ))}
                </div>

                <div className="cv-download-box">
                  <button className="btn-full-cv" onClick={onOpenCvModal}>
                    <FileDown size={16} />
                    <span>Télécharger mon CV Complet (PDF)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}