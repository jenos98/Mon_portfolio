import React from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Volume2, 
  VolumeX, 
  FileDown, 
  Check, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { STEPS_CONFIG } from '../data/worldData';

export default function StepNavigator({ 
  currentStepIndex, 
  onNextStep, 
  onPrevStep, 
  onGoToStep, 
  onOpenCvModal,
  isMuted,
  onToggleSound
}) {
  const currentStep = STEPS_CONFIG[currentStepIndex] || STEPS_CONFIG[0];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === STEPS_CONFIG.length - 1;

  return (
    <>
      {/* =========================================================================
          BARRE DE NAVIGATION SUPÉRIEURE PERMANENTE HAUT DE GAMME
         ========================================================================= */}
      <header className="guided-navbar">
        {/* Monogramme / Identité à gauche */}
        <div className="navbar-brand-area" onClick={() => onGoToStep(0)} title="Retour à l'accueil">
          <div className="nav-avatar-icon">J</div>
          <div className="nav-brand-titles">
            <span className="brand-title-strong">JENOS</span>
            <span className="brand-subtitle-dim">Génie Info & IA</span>
          </div>
        </div>

        {/* 6 Onglets de parcours linéaires */}
        <nav className="navbar-steps-menu">
          {STEPS_CONFIG.map((step) => {
            const isActive = step.index === currentStepIndex;
            const isCompleted = step.index < currentStepIndex;

            return (
              <button
                key={step.id}
                className={`step-menu-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                onClick={() => onGoToStep(step.index)}
              >
                <span className="step-num-pill">{step.number}</span>
                <span className="step-name">{step.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Actions à droite : CV & Audio */}
        <div className="navbar-controls-area">
          <button 
            className="btn-icon-minimal" 
            onClick={onToggleSound}
            title={isMuted ? "Activer l'ambiance sonore" : "Couper le son"}
          >
            {isMuted ? <VolumeX size={16} color="#94a3b8" /> : <Volume2 size={16} color="#38bdf8" />}
          </button>

          <button 
            className="btn-nav-cv-direct" 
            onClick={onOpenCvModal}
            title="Consulter ou télécharger le CV complet"
          >
            <FileDown size={14} />
            <span>CV</span>
          </button>
        </div>
      </header>

      {/* =========================================================================
          BARRE DE PROGRESSION & CONTRÔLE INFÉRIEURE DU PARCOURS
         ========================================================================= */}
      <footer className="guided-footer-controls">
        {/* Bouton Précédent */}
        <button 
          className={`btn-step-nav btn-prev ${isFirstStep ? 'disabled' : ''}`}
          onClick={onPrevStep}
          disabled={isFirstStep}
          title="Étape précédente (ou touche Flèche Gauche)"
        >
          <ArrowLeft size={16} />
          <span>Précédent</span>
        </button>

        {/* Indicateur de progression et timeline cliquable */}
        <div className="progress-center-panel">
          <div className="step-indicator-text">
            <span className="step-count">Étape {currentStepIndex + 1} sur {STEPS_CONFIG.length}</span>
            <span className="step-divider">•</span>
            <span className="step-title-highlight">{currentStep.label}</span>
          </div>

          <div className="step-dots-row">
            {STEPS_CONFIG.map((step) => {
              const isActive = step.index === currentStepIndex;
              const isPast = step.index < currentStepIndex;

              return (
                <button
                  key={step.id}
                  className={`progress-dot-btn ${isActive ? 'active' : ''} ${isPast ? 'past' : ''}`}
                  onClick={() => onGoToStep(step.index)}
                  title={`Aller à : ${step.label}`}
                />
              );
            })}
          </div>
        </div>

        {/* Bouton Suivant */}
        <button 
          className="btn-step-nav btn-next"
          onClick={onNextStep}
          title="Étape suivante (ou touche Flèche Droite)"
        >
          <span>{isLastStep ? 'Terminer' : 'Suivant'}</span>
          <ArrowRight size={16} />
        </button>
      </footer>
    </>
  );
}
