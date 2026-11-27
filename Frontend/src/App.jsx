import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import ForestScene from './components/ForestScene';
import WalkingAvatar from './components/WalkingAvatar';
import ForestHUD from './components/ForestHUD';
import ZoneModal from './components/ZoneModal';
import CvModal from './components/CvModal';
import { FOREST_ZONES, PROJECTS_DATA } from './data/worldData';
import { sound } from './utils/audio';

export default function App() {
  // Position actuelle de l'avatar [x, y, z]
  const [avatarPos, setAvatarPos] = useState([0, 0, 0]);

  // Cible de déplacement physique (clic sur le sentier ou barre de navigation)
  const [targetDestination, setTargetDestination] = useState(null);
  const [targetZoneLabel, setTargetZoneLabel] = useState('');
  const targetZoneIdRef = useRef(null);

  // Zone actuellement à portée de détection
  const [currentNearZoneId, setCurrentNearZoneId] = useState('home');

  // Zone actuellement ouverte dans l'interface
  const [activeModalZoneId, setActiveModalZoneId] = useState(null);

  // Zone précédemment fermée par l'utilisateur (Cooldown d'anti-réouverture en boucle)
  const [suppressedZoneId, setSuppressedZoneId] = useState(null);

  // Transition visuelle d'entrée dans un bâtiment
  const [isEnteringTransition, setIsEnteringTransition] = useState(false);
  const [transitionZoneName, setTransitionZoneName] = useState('');

  // Projet sélectionné dans l'Immeuble des Projets
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS_DATA[0].id);

  // Modale CV 2D imprimable
  const [isCvOpen, setIsCvOpen] = useState(false);

  // État audio muet
  const [isMuted, setIsMuted] = useState(false);

  // Touches actives pour le déplacement clavier
  const activeKeys = useRef({});

  // Déclencheur d'entrée automatique dans un bâtiment
  const triggerAutomaticEntrance = useCallback((zoneId) => {
    const zone = FOREST_ZONES.find((z) => z.id === zoneId);
    if (!zone) return;

    sound.playInteract();
    setTransitionZoneName(zone.title);
    setIsEnteringTransition(true);
    setTargetDestination(null);
    setTargetZoneLabel('');
    targetZoneIdRef.current = null;

    setTimeout(() => {
      setIsEnteringTransition(false);
      setActiveModalZoneId(zoneId);
    }, 280);
  }, []);

  // Détection continue de la position et de l'entrée automatique dans les bâtiments
  const handlePositionUpdate = useCallback((pos) => {
    setAvatarPos(pos);

    let foundZoneId = null;
    let minDistance = Infinity;

    for (const zone of FOREST_ZONES) {
      // 1. Détection de proximité globale pour le HUD
      const dxPath = pos[0] - zone.pathPosition[0];
      const dzPath = pos[2] - zone.pathPosition[2];
      const dPath = Math.sqrt(dxPath * dxPath + dzPath * dzPath);

      const dxStruct = pos[0] - zone.structurePosition[0];
      const dzStruct = pos[2] - zone.structurePosition[2];
      const dStruct = Math.sqrt(dxStruct * dxStruct + dzStruct * dzStruct);

      const distMin = Math.min(dPath, dStruct);

      if (distMin <= zone.interactionRadius && distMin < minDistance) {
        minDistance = distMin;
        foundZoneId = zone.id;
      }

      // 2. Détection d'entrée automatique dans la zone d'accès du bâtiment
      const trigger = zone.entranceTrigger || zone.structurePosition;
      const dxEntry = pos[0] - trigger[0];
      const dzEntry = pos[2] - trigger[2];
      const distEntry = Math.sqrt(dxEntry * dxEntry + dzEntry * dzEntry);

      const entranceRadius = zone.entranceRadius || 3.0;

      // Si le personnage franchit le seuil d'entrée d'un bâtiment
      if (distEntry <= entranceRadius) {
        // Condition d'ouverture automatique :
        // - Pas de modale déjà ouverte
        // - Pas de modale CV ouverte
        // - Pas de transition en cours
        // - Le visiteur ne vient pas tout juste de fermer ce bâtiment (anti-répétition)
        if (!activeModalZoneId && !isCvOpen && !isEnteringTransition && suppressedZoneId !== zone.id) {
          triggerAutomaticEntrance(zone.id);
        }
      }

      // Réactivation de la détection lorsque le personnage s'éloigne du bâtiment fermé
      if (suppressedZoneId === zone.id && distEntry > (zone.interactionRadius + 1.2)) {
        setSuppressedZoneId(null);
      }
    }

    setCurrentNearZoneId(foundZoneId);
  }, [activeModalZoneId, isCvOpen, isEnteringTransition, suppressedZoneId, triggerAutomaticEntrance]);

  // Déplacement physique vers un bâtiment sélectionné dans la barre supérieure
  const handleNavigateToZone = useCallback((zoneId) => {
    const zone = FOREST_ZONES.find((z) => z.id === zoneId);
    if (!zone) return;

    sound.playUiClick();
    // Lever le blocage éventuel sur cette zone
    setSuppressedZoneId(null);
    targetZoneIdRef.current = zone.id;

    // Définir la cible physique d'entrée face au bâtiment
    const trigger = zone.entranceTrigger || zone.pathPosition;
    setTargetDestination([trigger[0], 0, trigger[2]]);
    setTargetZoneLabel(zone.title);
  }, []);

  // Clic direct sur le sentier ou sol
  const handlePathClick = useCallback((point) => {
    if (activeModalZoneId || isCvOpen) return;

    sound.playUiClick();
    setSuppressedZoneId(null);
    targetZoneIdRef.current = null;
    setTargetDestination(point);
    setTargetZoneLabel('Destination cliquée');
  }, [activeModalZoneId, isCvOpen]);

  // Arrivée physique à destination
  const handleDestinationReached = useCallback(() => {
    const reachedTargetId = targetZoneIdRef.current;
    setTargetDestination(null);
    setTargetZoneLabel('');
    targetZoneIdRef.current = null;

    // Si on marchait vers un bâtiment précis, entrer automatiquement
    if (reachedTargetId && !activeModalZoneId) {
      triggerAutomaticEntrance(reachedTargetId);
    }
  }, [activeModalZoneId, triggerAutomaticEntrance]);

  // Fermeture d'une modale et reprise immédiate de la marche
  const handleCloseZoneModal = useCallback(() => {
    sound.playUiClick();
    // Mémoriser la zone fermée pour éviter qu'elle ne se rouvre immédiatement
    if (activeModalZoneId) {
      setSuppressedZoneId(activeModalZoneId);
    }
    setActiveModalZoneId(null);
  }, [activeModalZoneId]);

  // Gestion des touches clavier
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignorer si l'utilisateur saisit dans un champ texte
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return;

      activeKeys.current[e.code] = true;

      // Annuler la marche autonome si l'utilisateur appuie sur les touches manuelles
      if (['KeyW', 'KeyS', 'KeyA', 'KeyD', 'KeyZ', 'KeyQ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        setTargetDestination(null);
        setTargetZoneLabel('');
        targetZoneIdRef.current = null;
      }

      // Touche E manuelle optionnelle
      if (e.code === 'KeyE' && currentNearZoneId && !activeModalZoneId && !isCvOpen) {
        e.preventDefault();
        triggerAutomaticEntrance(currentNearZoneId);
      }

      // Touche Échap pour fermer immédiatement l'interface
      if (e.code === 'Escape') {
        if (activeModalZoneId) handleCloseZoneModal();
        if (isCvOpen) setIsCvOpen(false);
      }
    };

    const handleKeyUp = (e) => {
      activeKeys.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [currentNearZoneId, activeModalZoneId, isCvOpen, triggerAutomaticEntrance, handleCloseZoneModal]);

  const handleToggleSound = () => {
    const nextMute = sound.toggleMute();
    setIsMuted(nextMute);
  };

  return (
    <div className="portfolio-app-root">
      {/* 1. SCÈNE 3D FORÊT CONTINUE (AVEC SENTIER ET PAVILLONS ALIGNÉS) */}
      <div className="three-canvas-container">
        <Canvas
          shadows
          camera={{ position: [0, 4.4, -7.0], fov: 46 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          {/* Environnement de forêt continu */}
          <ForestScene
            avatarPosition={avatarPos}
            onPathClick={handlePathClick}
            onOpenZone={triggerAutomaticEntrance}
            activeNearZone={currentNearZoneId}
          />

          {/* Personnage qui marche physiquement */}
          <WalkingAvatar
            activeKeys={activeKeys}
            targetDestination={targetDestination}
            onDestinationReached={handleDestinationReached}
            onPositionUpdate={handlePositionUpdate}
          />
        </Canvas>
      </div>

      {/* 2. TRANSITION VISUELLE D'ENTRÉE AUTOMATIQUE DANS UN BÂTIMENT */}
      {isEnteringTransition && (
        <div className="building-entrance-transition-overlay animate-fade-in">
          <div className="transition-badge">
            <span className="transition-pulse-ring" />
            <span>Entrée dans : <strong>{transitionZoneName}</strong></span>
          </div>
        </div>
      )}

      {/* 3. HUD & BARRE DE NAVIGATION SUPÉRIEURE */}
      <ForestHUD
        currentNearZoneId={currentNearZoneId}
        isWalkingToTarget={!!targetDestination}
        targetZoneLabel={targetZoneLabel}
        onNavigateToZone={handleNavigateToZone}
        onOpenZoneModal={triggerAutomaticEntrance}
        onOpenCvModal={() => setIsCvOpen(true)}
        isMuted={isMuted}
        onToggleSound={handleToggleSound}
      />

      {/* 4. MODALE D'INTERACTION DE L'ESPACE ACTIF */}
      <ZoneModal
        zoneId={activeModalZoneId}
        isOpen={!!activeModalZoneId}
        onClose={handleCloseZoneModal}
        onWalkToZone={handleNavigateToZone}
        selectedProjectId={selectedProjectId}
        onSelectProject={(id) => setSelectedProjectId(id)}
        onOpenCvModal={() => setIsCvOpen(true)}
      />

      {/* 5. MODALE CV COMPLET (2D) */}
      <CvModal
        isOpen={isCvOpen}
        onClose={() => setIsCvOpen(false)}
      />
    </div>
  );
}