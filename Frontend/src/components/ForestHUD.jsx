import React from 'react';
import { 
  Compass, 
  User, 
  Cpu, 
  Layers, 
  GraduationCap, 
  PhoneCall, 
  FileText, 
  Volume2, 
  VolumeX, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { FOREST_ZONES } from '../data/worldData';
import { sound } from '../utils/audio';

export default function ForestHUD({
  currentNearZoneId,
  isWalkingToTarget,
  targetZoneLabel,
  onNavigateToZone,
  onOpenZoneModal,
  onOpenCvModal,
  isMuted,
  onToggleSound
}) {
  const currentNearZone = FOREST_ZONES.find((z) => z.id === currentNearZoneId);

  const getZoneIcon = (iconName) => {
    switch (iconName) {
      case 'Compass': return <Compass size={16} />;
      case 'User': return <User size={16} />;
      case 'Cpu': return <Cpu size={16} />;
      case 'Layers': return <Layers size={16} />;
      case 'GraduationCap': return <GraduationCap size={16} />;
      case 'PhoneCall': return <PhoneCall size={16} />;
      default: return <Compass size={16} />;
    }
  };

  const handleZoneNavClick = (zoneId) => {
    sound.playUiClick();
    onNavigateToZone(zoneId);
  };

  return (
    <div className="forest-hud-root">
      {/* 1. BARRE DE NAVIGATION SUPÉRIEURE HAUT DE GAMME */}
      <header className="forest-top-navbar">
        {/* Monogramme / Identité */}
        <div className="forest-nav-brand" onClick={() => handleZoneNavClick('home')}>
          <div className="forest-brand-avatar">J</div>
          <div className="forest-brand-text">
            <span className="forest-brand-name">Jenos</span>
            <span className="forest-brand-role">Génie Informatique & IA</span>
          </div>
        </div>

        {/* Liste des 6 zones le long du sentier */}
        <nav className="forest-nav-items">
          {FOREST_ZONES.map((zone) => {
            const isNear = currentNearZoneId === zone.id;
            return (
              <button
                key={zone.id}
                className={`forest-nav-link ${isNear ? 'active' : ''}`}
                onClick={() => handleZoneNavClick(zone.id)}
                title={`Marcher vers : ${zone.title}`}
              >
                <span className="forest-nav-number">{zone.number}</span>
                <span className="forest-nav-label">{zone.label}</span>
                {isNear && <span className="forest-nav-dot" style={{ backgroundColor: zone.accentColor }} />}
              </button>
            );
          })}
        </nav>

        {/* Boutons d'action rapides (CV & Audio) */}
        <div className="forest-nav-actions">
          <button 
            className="forest-cv-nav-btn" 
            onClick={() => {
              sound.playUiClick();
              onOpenCvModal();
            }}
            title="Consulter et télécharger mon CV au format 2D"
          >
            <FileText size={16} />
            <span className="forest-cv-btn-text">Mon CV</span>
          </button>

          <button 
            className="forest-sound-btn" 
            onClick={onToggleSound} 
            title={isMuted ? "Activer l'ambiance sonore" : "Couper le son"}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </header>

      {/* 2. INDICATEUR DE MARCHE AUTONOME VERS UNE DESTINATION */}
      {isWalkingToTarget && (
        <div className="forest-walking-indicator">
          <span className="walking-pulse-dot" />
          <span>Le personnage marche vers : <strong>{targetZoneLabel}</strong>...</span>
          <span className="walking-hint">· Touches ZQSD / Flèches pour reprendre la main</span>
        </div>
      )}

      {/* 3. BANNIÈRE D'INTERACTION DE ZONE (LORSQUE LE PERSONNAGE EST PROCHE D'UN ESPACE) */}
      {currentNearZone && (
        <div className="forest-proximity-banner" onClick={() => onOpenZoneModal(currentNearZone.id)}>
          <div className="proximity-banner-badge" style={{ borderColor: currentNearZone.accentColor, color: currentNearZone.accentColor }}>
            Zone {currentNearZone.number}
          </div>
          <div className="proximity-banner-content">
            <h3 className="proximity-banner-title">{currentNearZone.title}</h3>
            <p className="proximity-banner-desc">{currentNearZone.subtitle}</p>
          </div>
          <div className="proximity-banner-action">
            <span className="key-badge">Entrée auto</span>
            <span className="proximity-action-text">Avancez ou Touche E</span>
            <ArrowRight size={16} />
          </div>
        </div>
      )}

      {/* 4. GUIDE DISCRET DES CONTRÔLES EN BAS D'ÉCRAN */}
      <footer className="forest-bottom-controls-hint">
        <div className="controls-pill">
          <span className="key-tag">ZQSD / Flèches</span>
          <span className="key-sep">ou</span>
          <span className="key-tag">Clic sur le sentier</span>
          <span className="key-sep">·</span>
          <span>Entrée automatique dans chaque bâtiment à l'approche</span>
        </div>
      </footer>
    </div>
  );
}