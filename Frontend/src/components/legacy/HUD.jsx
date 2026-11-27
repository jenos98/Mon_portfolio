import React, { useState } from 'react';
import { 
  Volume2, 
  VolumeX, 
  FileDown, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import MiniMap from './MiniMap';
import { sound } from '../utils/audio';

export default function HUD({ 
  nearbyBuilding, 
  onInteract, 
  onTeleport, 
  onNavSelect,
  activeSection,
  buildings,
  avatarPos,
  avatarRotation
}) {
  const [isMuted, setIsMuted] = useState(false);

  const toggleSound = () => {
    const nextMute = sound.toggleMute();
    setIsMuted(nextMute);
  };

  const navItems = [
    { id: 'home', label: 'Accueil' },
    { id: 'about', label: 'À propos' },
    { id: 'projects', label: 'Projets' },
    { id: 'skills', label: 'Compétences' },
    { id: 'timeline', label: 'Parcours' },
    { id: 'contact', label: 'Contact' },
    { id: 'cv', label: 'CV' }
  ];

  return (
    <div className="hud-overlay">
      {/* VÉRITABLE BARRE DE NAVIGATION SUPÉRIEURE PROFESSIONNELLE */}
      <header className="navbar-container">
        {/* Monogramme / Identité sobre à gauche */}
        <div 
          className="nav-brand" 
          onClick={() => onNavSelect('home')} 
          title="Jenos — Développeur informatique & futur ingénieur en IA"
        >
          <div className="brand-badge">J</div>
          <div className="brand-text">
            <span className="brand-name">JENOS</span>
            <span className="brand-role">Génie Informatique & IA</span>
          </div>
        </div>

        {/* Liens de navigation centraux */}
        <nav className="nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link-btn ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => onNavSelect(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions à droite : Audio et CV PDF */}
        <div className="nav-actions">
          <button 
            className="nav-icon-btn" 
            onClick={toggleSound}
            title={isMuted ? "Activer l'ambiance sonore" : "Couper le son"}
          >
            {isMuted ? <VolumeX size={15} color="#94a3b8" /> : <Volume2 size={15} color="#38bdf8" />}
          </button>

          <button 
            className="nav-btn-cv"
            onClick={() => onNavSelect('cv')}
            title="Consulter le CV complet"
          >
            <FileDown size={14} />
            <span>Télécharger CV</span>
          </button>
        </div>
      </header>

      {/* Radar Mini-Map discret et épuré dans le coin supérieur droit */}
      <MiniMap 
        avatarPos={avatarPos}
        avatarRotation={avatarRotation}
        buildings={buildings}
        onTeleport={onTeleport}
      />

      {/* Bulle d'interaction contextuelle minimale et élégante (apparaît uniquement près d'un bâtiment) */}
      {nearbyBuilding && (
        <div 
          className="contextual-interaction-pill" 
          onClick={() => onInteract(nearbyBuilding)}
        >
          <div className="pill-key">ESPACE</div>
          <div className="pill-content">
            <span className="pill-title">{nearbyBuilding.name}</span>
            <span className="pill-sub">Cliquer ou appuyer pour découvrir</span>
          </div>
          <ArrowRight size={14} className="pill-arrow" />
        </div>
      )}
    </div>
  );
}
