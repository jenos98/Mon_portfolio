import React, { useState, useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  Layers, 
  Code2, 
  Cpu, 
  Target, 
  AlertTriangle, 
  CheckCircle2, 
  Workflow, 
  Github, 
  ArrowUpCircle,
  Radio,
  Terminal,
  Bot,
  Sparkles,
  MessageSquareQuote,
  Mic,
  ChevronRight
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/worldData';
import { sound } from '../utils/audio';

export default function ProjectModal({ building, initialFloor = 0, onClose }) {
  const [selectedFloor, setSelectedFloor] = useState(initialFloor);
  const [telemetryLogs, setTelemetryLogs] = useState([
    '[BOOT] ESP32 & Arduino initialisés (Bus I2C prêt)',
    '[SENSORS] Capteur ultrason HC-SR04: distance=28cm',
    '[MQTT] Broker connecté -> /robot/telemetry (TLS)',
    '[STATUS] Système physique prêt & opérationnel'
  ]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [monarcVoiceInput, setMonarcVoiceInput] = useState('');
  const [monarcResponse, setMonarcResponse] = useState('Bonjour ! Je suis MONARC, assistant IA à inférence locale. Comment puis-je vous assister ?');
  const [isMonarcThinking, setIsMonarcThinking] = useState(false);

  useEffect(() => {
    sound.playInteract();
  }, []);

  // Déterminer le projet actif à partir de l'étage sélectionné dans l'immeuble
  const currentProject = PROJECTS_DATA[selectedFloor] || PROJECTS_DATA[0];

  const handleFloorChange = (floorIndex) => {
    sound.playUiClick();
    setSelectedFloor(floorIndex);
  };

  // Simulation d'interaction vocale/NLP avec MONARC
  const handleMonarcPrompt = (e) => {
    e.preventDefault();
    if (!monarcVoiceInput.trim()) return;

    sound.playUiClick();
    setIsMonarcThinking(true);
    const input = monarcVoiceInput;
    setMonarcVoiceInput('');

    setTimeout(() => {
      setIsMonarcThinking(false);
      sound.playUiClick();
      setMonarcResponse(`[MONARC Ollama] Requête analysée : "${input}". Modèle local actif : intention validée et mémoire contextuelle actualisée.`);
    }, 550);
  };

  // Simulation IoT
  const handleSimulateTelemetry = () => {
    setIsSimulating(true);
    sound.playUiClick();
    setTimeout(() => {
      const dist = (12 + Math.random() * 45).toFixed(0);
      const temp = (21 + Math.random() * 3.5).toFixed(1);
      const newLog = `[TELEMETRY] Capteur BME280: ${temp}°C | Distance: ${dist}cm | Microcontrôleur OK`;
      setTelemetryLogs(prev => [...prev.slice(-4), newLog]);
      setIsSimulating(false);
    }, 400);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container project-tower-modal" onClick={(e) => e.stopPropagation()}>
        {/* En-tête de l'Immeuble des Projets */}
        <div className="modal-header tower-modal-header">
          <div className="tower-header-title">
            <span className="tower-badge">L'Immeuble des Projets</span>
            <h2 className="modal-title">Espace Réalisations & Ingénierie</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose} title="Fermer la vue">
            <X size={18} />
          </button>
        </div>

        {/* Corps principal : Ascenseur interactif à gauche + Détails complets du projet à droite */}
        <div className="tower-body-layout">
          {/* SÉLECTEUR D'ASCENSEUR INTERACTIF (4 NIVEAUX) */}
          <aside className="elevator-shaft">
            <div className="elevator-shaft-header">
              <ArrowUpCircle size={15} color="#38bdf8" />
              <span>Ascenseur</span>
            </div>

            <div className="elevator-floors-list">
              {PROJECTS_DATA.map((proj, idx) => {
                const isActive = selectedFloor === idx;
                return (
                  <button
                    key={proj.id}
                    className={`elevator-level-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleFloorChange(idx)}
                  >
                    <div className="level-indicator">
                      <span className="level-number">{proj.floorNum}</span>
                    </div>
                    <div className="level-meta">
                      <span className="level-floor-name">{proj.floor}</span>
                      <strong className="level-proj-name">{proj.name}</strong>
                    </div>
                    <ChevronRight size={14} className="level-chevron" />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* FICHE DÉTAILLÉE DU PROJET CORRESPONDANT À L'ÉTAGE */}
          <main className="project-detail-view">
            {/* Header du projet */}
            <div className="proj-view-header">
              <div>
                <div className="proj-meta-badges">
                  <span className="proj-category-pill">{currentProject.category}</span>
                  <span className="proj-status-pill">{currentProject.status}</span>
                </div>
                <h3 className="proj-name-heading">{currentProject.name}</h3>
              </div>

              {currentProject.github && (
                <a 
                  href={currentProject.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="proj-github-btn"
                  title="Consulter le code source sur GitHub"
                >
                  <Github size={15} />
                  <span>Dépôt GitHub</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>

            {/* Description générale */}
            <p className="proj-summary-text">{currentProject.summary}</p>

            {/* Grille : Problématique & Objectifs */}
            <div className="proj-specs-grid">
              <div className="spec-card problem-card">
                <div className="spec-card-title">
                  <AlertTriangle size={15} color="#f59e0b" />
                  <span>Problématique résolue</span>
                </div>
                <p>{currentProject.problem}</p>
              </div>

              <div className="spec-card objectives-card">
                <div className="spec-card-title">
                  <Target size={15} color="#38bdf8" />
                  <span>Objectifs visés</span>
                </div>
                <p>{currentProject.objectives}</p>
              </div>
            </div>

            {/* Technologies utilisées */}
            <div className="proj-section-block">
              <h4 className="proj-section-title">
                <Code2 size={15} /> Technologies & Outils
              </h4>
              <div className="tech-pills-row">
                {currentProject.technologies.map((tech, i) => (
                  <span key={i} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>

            {/* Architecture technique */}
            <div className="proj-section-block">
              <h4 className="proj-section-title">
                <Workflow size={15} /> Architecture Technique
              </h4>
              <p className="architecture-text">{currentProject.architecture}</p>
            </div>

            {/* Fonctionnalités principales */}
            <div className="proj-section-block">
              <h4 className="proj-section-title">
                <CheckCircle2 size={15} color="#10b981" /> Fonctionnalités Principales
              </h4>
              <ul className="features-checklist">
                {currentProject.features.map((feat, i) => (
                  <li key={i}>
                    <span className="bullet-point" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Difficultés rencontrées & démarche d'ingénieur */}
            <div className="proj-section-block">
              <h4 className="proj-section-title">
                <AlertTriangle size={15} color="#a78bfa" /> Difficultés & Solutions d'Ingénierie
              </h4>
              <p className="challenges-text">{currentProject.challenges}</p>
            </div>

            {/* Démonstration interactive spécifique selon le projet */}
            {currentProject.id === 'monarc' && (
              <div className="proj-demo-box">
                <div className="demo-box-header">
                  <Bot size={16} color="#c084fc" />
                  <span>Démonstration d'interaction avec MONARC</span>
                </div>
                <div className="monarc-dialog-preview">
                  <MessageSquareQuote size={16} color="#c084fc" />
                  <p>{isMonarcThinking ? "Traitement par le modèle local Ollama..." : monarcResponse}</p>
                </div>
                <form onSubmit={handleMonarcPrompt} className="monarc-interactive-form">
                  <input 
                    type="text" 
                    placeholder="Tester une commande vocale/textuelle pour MONARC..."
                    value={monarcVoiceInput}
                    onChange={(e) => setMonarcVoiceInput(e.target.value)}
                  />
                  <button type="submit" disabled={isMonarcThinking}>
                    <Mic size={14} />
                    <span>Tester</span>
                  </button>
                </form>
              </div>
            )}

            {currentProject.id === 'iot-embedded' && (
              <div className="proj-demo-box">
                <div className="demo-box-header">
                  <Terminal size={15} color="#34d399" />
                  <span>Flux de télémétrie des microcontrôleurs (Arduino / ESP32)</span>
                  <button 
                    className="telemetry-trigger-btn"
                    onClick={handleSimulateTelemetry}
                    disabled={isSimulating}
                  >
                    <Radio size={13} className={isSimulating ? 'animate-spin' : ''} />
                    <span>{isSimulating ? 'Mesure...' : 'Acquérir Signal'}</span>
                  </button>
                </div>
                <div className="telemetry-screen-preview">
                  {telemetryLogs.map((log, i) => (
                    <div key={i} className="telemetry-line">{log}</div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>

        {/* Pied de l'immeuble */}
        <div className="modal-footer tower-footer">
          <span className="tower-footer-hint">
            Utilisez les boutons d'ascenseur pour passer du rez-de-chaussée au 3ème étage.
          </span>
          <button className="btn-secondary" onClick={onClose}>
            Retourner au campus 3D
          </button>
        </div>
      </div>
    </div>
  );
}
