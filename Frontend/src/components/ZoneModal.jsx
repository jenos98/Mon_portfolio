import React from 'react';
import { X, ArrowRight, Footprints, Compass } from 'lucide-react';
import StepViews from './StepViews';
import { FOREST_ZONES } from '../data/worldData';
import { sound } from '../utils/audio';

export default function ZoneModal({
  zoneId,
  isOpen,
  onClose,
  onWalkToZone,
  selectedProjectId,
  onSelectProject,
  onOpenCvModal
}) {
  if (!isOpen || !zoneId) return null;

  const currentZone = FOREST_ZONES.find((z) => z.id === zoneId) || FOREST_ZONES[0];
  const currentIndex = currentZone.index;
  const nextZone = currentIndex < FOREST_ZONES.length - 1 ? FOREST_ZONES[currentIndex + 1] : null;

  const handleNextZoneWalk = () => {
    sound.playUiClick();
    onClose();
    if (nextZone && onWalkToZone) {
      onWalkToZone(nextZone.id);
    }
  };

  const handleClose = () => {
    sound.playUiClick();
    onClose();
  };

  return (
    <div className="zone-modal-overlay" onClick={handleClose}>
      <div 
        className="zone-modal-window" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* En-tête de la modale */}
        <div className="zone-modal-header">
          <div className="zone-modal-title-group">
            <span className="zone-modal-badge" style={{ borderColor: currentZone.accentColor, color: currentZone.accentColor }}>
              Zone {currentZone.number} · Sentier Forestier
            </span>
            <h2 className="zone-modal-title">{currentZone.title}</h2>
            <p className="zone-modal-subtitle">{currentZone.subtitle}</p>
          </div>
          <button 
            className="zone-modal-close-btn" 
            onClick={handleClose} 
            title="Reprendre la marche (Échap)"
          >
            <X size={22} />
          </button>
        </div>

        {/* Corps de contenu de l'espace de découverte */}
        <div className="zone-modal-body">
          <StepViews
            currentStepIndex={currentIndex}
            onNextStep={handleNextZoneWalk}
            onPrevStep={() => {}}
            onGoToStep={(idx) => {
              const target = FOREST_ZONES[idx];
              if (target && onWalkToZone) {
                onClose();
                onWalkToZone(target.id);
              }
            }}
            selectedProjectId={selectedProjectId}
            onSelectProject={onSelectProject}
            onOpenCvModal={onOpenCvModal}
          />
        </div>

        {/* Pied d'action de la modale */}
        <div className="zone-modal-footer">
          <button className="zone-modal-action-btn secondary" onClick={handleClose}>
            <Footprints size={18} />
            <span>Reprendre la marche sur le sentier</span>
          </button>

          {nextZone && (
            <button className="zone-modal-action-btn primary" onClick={handleNextZoneWalk}>
              <span>Marcher vers : {nextZone.label}</span>
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}