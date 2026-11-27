import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { FOREST_ZONES } from '../data/worldData';

// Composant Arbre Conifère / Pin
function PineTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Tronc */}
      <mesh castShadow position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.22, 0.32, 2.4, 8]} />
        <meshStandardMaterial color="#3e2723" roughness={0.9} />
      </mesh>
      {/* Étage feuillage bas */}
      <mesh castShadow position={[0, 2.5, 0]}>
        <coneGeometry args={[1.5, 2.2, 7]} />
        <meshStandardMaterial color="#1b4332" roughness={0.8} />
      </mesh>
      {/* Étage feuillage milieu */}
      <mesh castShadow position={[0, 3.8, 0]}>
        <coneGeometry args={[1.2, 1.9, 7]} />
        <meshStandardMaterial color="#2d6a4f" roughness={0.8} />
      </mesh>
      {/* Étage feuillage haut */}
      <mesh castShadow position={[0, 4.9, 0]}>
        <coneGeometry args={[0.85, 1.6, 7]} />
        <meshStandardMaterial color="#40916c" roughness={0.8} />
      </mesh>
    </group>
  );
}

// Composant Arbre Feuillu / Chêne forestier
function BroadleafTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Tronc noueux */}
      <mesh castShadow position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.28, 0.4, 2.8, 8]} />
        <meshStandardMaterial color="#2c1810" roughness={0.9} />
      </mesh>
      {/* Canopée touffue en volumes organiques */}
      <mesh castShadow position={[0, 3.2, 0]}>
        <dodecahedronGeometry args={[1.6, 1]} />
        <meshStandardMaterial color="#1e4620" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[-0.4, 3.8, 0.3]}>
        <dodecahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0.4, 3.7, -0.2]}>
        <dodecahedronGeometry args={[1.3, 1]} />
        <meshStandardMaterial color="#1b4332" roughness={0.85} />
      </mesh>
    </group>
  );
}

// Lanterne / Borne lumineuse le long du sentier
function PathLantern({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Poteau en acier noir mat */}
      <mesh castShadow position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 2.2, 8]} />
        <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Tête de lanterne */}
      <mesh position={[0, 2.2, 0.15]}>
        <boxGeometry args={[0.26, 0.32, 0.26]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Diffuseur lumineux chaud */}
      <mesh position={[0, 2.15, 0.15]}>
        <boxGeometry args={[0.18, 0.22, 0.18]} />
        <meshBasicMaterial color="#fef08a" />
      </mesh>
      {/* Lumière ponctuelle douce éclairant le sol */}
      <pointLight position={[0, 2.1, 0.25]} intensity={1.2} distance={6.5} color="#fde047" />
    </group>
  );
}

// Zone 1 : Arche d'Entrée & Accueil (Z = 0)
function WelcomeEntranceZone({ onZoneClick, isNear }) {
  return (
    <group position={[0, 0, 0]}>
      {/* Pilier gauche de l'arche */}
      <mesh castShadow position={[-2.4, 2.2, 0]}>
        <boxGeometry args={[0.6, 4.4, 0.6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>
      {/* Pilier droit de l'arche */}
      <mesh castShadow position={[2.4, 2.2, 0]}>
        <boxGeometry args={[0.6, 4.4, 0.6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>
      {/* Traverse supérieure contemporaine */}
      <mesh castShadow position={[0, 4.3, 0]}>
        <boxGeometry args={[5.6, 0.45, 0.7]} />
        <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Plaque d'accueil avec titre */}
      <mesh position={[0, 3.8, 0.36]}>
        <boxGeometry args={[4.2, 0.45, 0.05]} />
        <meshStandardMaterial color="#38bdf8" metalness={0.3} roughness={0.2} />
      </mesh>
      
      {/* Monolithe latéral interactif */}
      <group position={[3.2, 0, 1.2]} onClick={onZoneClick}>
        <mesh castShadow position={[0, 0.9, 0]}>
          <boxGeometry args={[0.9, 1.8, 0.4]} />
          <meshStandardMaterial color={isNear ? "#0284c7" : "#1e293b"} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.2, 0.22]}>
          <boxGeometry args={[0.7, 0.8, 0.05]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.2} />
        </mesh>
        {isNear && <pointLight position={[0, 1.5, 0.5]} intensity={1.5} distance={4} color="#38bdf8" />}
      </group>

      {/* Anneau lumineux au sol */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.8, 3.1, 32]} />
        <meshBasicMaterial color={isNear ? "#38bdf8" : "#334155"} opacity={isNear ? 0.8 : 0.3} transparent />
      </mesh>

      <Html position={[0, 5.2, 0]} center distanceFactor={22}>
        <div className={`building-tag ${isNear ? 'active' : ''}`} onClick={onZoneClick}>
          <span className="dot" style={{ backgroundColor: '#38bdf8' }} />
          <span>Zone 1 · Accueil & Bienvenue</span>
        </div>
      </Html>
    </group>
  );
}

// Zone 2 : Pavillon À Propos (x = 4.2, z = 22)
function AboutPavilionZone({ onZoneClick, isNear }) {
  return (
    <group position={[4.2, 0, 22]} onClick={onZoneClick}>
      {/* Plateforme en bois sombre surélevée */}
      <mesh receiveShadow position={[0, 0.15, 0]}>
        <boxGeometry args={[4.8, 0.3, 4.8]} />
        <meshStandardMaterial color="#2d3748" roughness={0.7} />
      </mesh>
      {/* Poteaux du pavillon */}
      <mesh castShadow position={[-2.1, 1.6, -2.1]}>
        <cylinderGeometry args={[0.08, 0.08, 3.0, 8]} />
        <meshStandardMaterial color="#10b981" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh castShadow position={[2.1, 1.6, -2.1]}>
        <cylinderGeometry args={[0.08, 0.08, 3.0, 8]} />
        <meshStandardMaterial color="#10b981" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh castShadow position={[-2.1, 1.6, 2.1]}>
        <cylinderGeometry args={[0.08, 0.08, 3.0, 8]} />
        <meshStandardMaterial color="#10b981" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh castShadow position={[2.1, 1.6, 2.1]}>
        <cylinderGeometry args={[0.08, 0.08, 3.0, 8]} />
        <meshStandardMaterial color="#10b981" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Toiture ajourée à claire-voie */}
      <mesh castShadow position={[0, 3.1, 0]}>
        <boxGeometry args={[5.2, 0.18, 5.2]} />
        <meshStandardMaterial color="#064e3b" roughness={0.6} />
      </mesh>
      {/* Stèle centrale d'information */}
      <mesh castShadow position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.45, 0.55, 1.8, 6]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[0, 1.95, 0]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshBasicMaterial color="#34d399" />
      </mesh>
      {isNear && <pointLight position={[0, 2.2, 0]} intensity={1.8} distance={5.5} color="#34d399" />}

      <Html position={[0, 4.2, 0]} center distanceFactor={20}>
        <div className={`building-tag ${isNear ? 'active' : ''}`} onClick={onZoneClick}>
          <span className="dot" style={{ backgroundColor: '#10b981' }} />
          <span>Zone 2 · À Propos & Vision</span>
        </div>
      </Html>
    </group>
  );
}

// Zone 3 : Clairière des Compétences (x = -4.2, z = 44)
function SkillsPlazaZone({ onZoneClick, isNear }) {
  const totemColors = ["#38bdf8", "#818cf8", "#a855f7", "#ec4899", "#f59e0b", "#10b981", "#64748b"];

  return (
    <group position={[-4.2, 0, 44]} onClick={onZoneClick}>
      {/* Dalle circulaire centrale */}
      <mesh receiveShadow position={[0, 0.1, 0]}>
        <cylinderGeometry args={[3.2, 3.4, 0.2, 32]} />
        <meshStandardMaterial color="#1e1e2f" roughness={0.7} />
      </mesh>

      {/* 7 Totems représentant les 7 domaines de compétences */}
      {totemColors.map((color, idx) => {
        const angle = (idx / 7) * Math.PI * 1.5 - Math.PI * 0.75;
        const rad = 2.4;
        const x = Math.cos(angle) * rad;
        const z = Math.sin(angle) * rad;
        return (
          <group key={idx} position={[x, 0, z]}>
            <mesh castShadow position={[0, 0.9, 0]}>
              <boxGeometry args={[0.3, 1.7, 0.3]} />
              <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0, 1.8, 0]}>
              <boxGeometry args={[0.18, 0.18, 0.18]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        );
      })}

      {/* Orbe central des technologies */}
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.4, 24, 24]} />
        <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
      </mesh>
      {isNear && <pointLight position={[0, 1.6, 0]} intensity={1.8} distance={5} color="#c084fc" />}

      <Html position={[0, 3.6, 0]} center distanceFactor={20}>
        <div className={`building-tag ${isNear ? 'active' : ''}`} onClick={onZoneClick}>
          <span className="dot" style={{ backgroundColor: '#8b5cf6' }} />
          <span>Zone 3 · Compétences (7 Domaines)</span>
        </div>
      </Html>
    </group>
  );
}

// Zone 4 : L'Immeuble Moderne des Projets (x = 5.0, z = 68)
function ProjectsBuildingZone({ onZoneClick, isNear }) {
  const elevatorRef = useRef();

  useFrame((state) => {
    if (elevatorRef.current) {
      const cycle = Math.sin(state.clock.elapsedTime * 0.8) * 0.5 + 0.5;
      elevatorRef.current.position.y = 1.0 + cycle * 5.2;
    }
  });

  return (
    <group position={[5.0, 0, 68]} onClick={onZoneClick}>
      {/* Dalle de base */}
      <mesh receiveShadow position={[0, 0.15, 0]}>
        <boxGeometry args={[5.6, 0.3, 5.6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </mesh>

      {/* Étage 1 (RDC : MonExamen) */}
      <mesh castShadow receiveShadow position={[0, 1.5, 0]}>
        <boxGeometry args={[4.4, 2.6, 4.4]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} />
      </mesh>

      {/* Étage 2 (1er étage : MONARC) */}
      <mesh castShadow receiveShadow position={[0, 3.8, 0]}>
        <boxGeometry args={[3.8, 2.2, 3.8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>

      {/* Étage 3 (2ème étage : TradeMind AI) */}
      <mesh castShadow receiveShadow position={[0, 5.7, 0]}>
        <boxGeometry args={[3.2, 1.8, 3.2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} />
      </mesh>

      {/* Étage 4 (Rooftop : IoT & Embarqué) */}
      <mesh castShadow receiveShadow position={[0, 7.2, 0]}>
        <boxGeometry args={[2.5, 1.4, 2.5]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>

      {/* Façades vitrées bleutées contemporaines */}
      <mesh position={[0, 3.8, 1.95]}>
        <boxGeometry args={[3.2, 1.6, 0.08]} />
        <meshStandardMaterial color="#38bdf8" opacity={0.4} transparent roughness={0.1} />
      </mesh>
      <mesh position={[0, 5.7, 1.65]}>
        <boxGeometry args={[2.6, 1.3, 0.08]} />
        <meshStandardMaterial color="#38bdf8" opacity={0.4} transparent roughness={0.1} />
      </mesh>

      {/* Colonne d'ascenseur extérieur sur flanc gauche */}
      <mesh position={[-2.35, 4.0, 0]}>
        <boxGeometry args={[0.15, 7.8, 0.8]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Cabine d'ascenseur panoramique */}
      <group ref={elevatorRef} position={[-2.45, 1.0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.75, 0.95, 0.75]} />
          <meshStandardMaterial color="#e2e8f0" opacity={0.6} transparent roughness={0.1} />
        </mesh>
        <pointLight intensity={1.0} distance={3.5} color="#38bdf8" />
      </group>

      {/* Entrée principale illuminée */}
      <mesh position={[0, 0.9, 2.22]}>
        <boxGeometry args={[1.6, 1.8, 0.08]} />
        <meshStandardMaterial color="#38bdf8" opacity={0.5} transparent />
      </mesh>
      {isNear && <pointLight position={[0, 1.5, 3.0]} intensity={2.0} distance={6} color="#f59e0b" />}

      <Html position={[0, 8.6, 0]} center distanceFactor={22}>
        <div className={`building-tag ${isNear ? 'active' : ''}`} onClick={onZoneClick}>
          <span className="dot" style={{ backgroundColor: '#f59e0b' }} />
          <span>Zone 4 · Immeuble des Projets</span>
        </div>
      </Html>
    </group>
  );
}

// Zone 5 : Allée du Parcours & Jalons (x = -4.0, z = 90)
function TimelinePathwayZone({ onZoneClick, isNear }) {
  const milestones = [
    { year: "2022-2023", label: "Génie Info 1" },
    { year: "2023-2024", label: "Génie Info 2" },
    { year: "2024-Présent", label: "Génie Info 3" },
    { year: "2026+", label: "Master IA & Robotique" }
  ];

  return (
    <group position={[-4.0, 0, 90]} onClick={onZoneClick}>
      {/* Dalle allongée pour la frise */}
      <mesh receiveShadow position={[0, 0.1, 0]}>
        <boxGeometry args={[3.2, 0.2, 6.2]} />
        <meshStandardMaterial color="#1e1e2f" roughness={0.7} />
      </mesh>

      {/* 4 Obélisques / Bornes chronologiques */}
      {milestones.map((m, idx) => {
        const z = -2.2 + idx * 1.5;
        return (
          <group key={idx} position={[0, 0, z]}>
            <mesh castShadow position={[0, 0.8, 0]}>
              <boxGeometry args={[0.5, 1.4, 0.5]} />
              <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.3} />
            </mesh>
            <mesh position={[0, 1.6, 0]}>
              <sphereGeometry args={[0.16, 16, 16]} />
              <meshBasicMaterial color="#ec4899" />
            </mesh>
          </group>
        );
      })}

      {isNear && <pointLight position={[0, 1.5, 0]} intensity={1.8} distance={5} color="#ec4899" />}

      <Html position={[0, 3.4, 0]} center distanceFactor={20}>
        <div className={`building-tag ${isNear ? 'active' : ''}`} onClick={onZoneClick}>
          <span className="dot" style={{ backgroundColor: '#ec4899' }} />
          <span>Zone 5 · Parcours Académique</span>
        </div>
      </Html>
    </group>
  );
}

// Zone 6 : La Cabine Téléphonique Rouge Anglaise (x = 0, z = 110)
function RedPhoneBoothZone({ onZoneClick, isNear }) {
  return (
    <group position={[0, 0, 110]} onClick={onZoneClick}>
      {/* Dalle de trottoir en pavés */}
      <mesh receiveShadow position={[0, 0.08, 0]}>
        <boxGeometry args={[2.4, 0.16, 2.4]} />
        <meshStandardMaterial color="#334155" roughness={0.8} />
      </mesh>

      {/* Socle rouge de la cabine */}
      <mesh castShadow position={[0, 0.25, 0]}>
        <boxGeometry args={[1.3, 0.22, 1.3]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* 4 Montants verticaux rouge vif biseautés */}
      <mesh castShadow position={[-0.58, 1.45, -0.58]}>
        <boxGeometry args={[0.12, 2.2, 0.12]} />
        <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh castShadow position={[0.58, 1.45, -0.58]}>
        <boxGeometry args={[0.12, 2.2, 0.12]} />
        <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh castShadow position={[-0.58, 1.45, 0.58]}>
        <boxGeometry args={[0.12, 2.2, 0.12]} />
        <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh castShadow position={[0.58, 1.45, 0.58]}>
        <boxGeometry args={[0.12, 2.2, 0.12]} />
        <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
      </mesh>

      {/* Panneaux vitrés avec petits carreaux (Faces Arrière, Gauche, Droite) */}
      <mesh position={[0, 1.5, -0.58]}>
        <boxGeometry args={[1.05, 1.9, 0.04]} />
        <meshStandardMaterial color="#bae6fd" opacity={0.35} transparent roughness={0.1} />
      </mesh>
      <mesh position={[-0.58, 1.5, 0]}>
        <boxGeometry args={[0.04, 1.9, 1.05]} />
        <meshStandardMaterial color="#bae6fd" opacity={0.35} transparent roughness={0.1} />
      </mesh>
      <mesh position={[0.58, 1.5, 0]}>
        <boxGeometry args={[0.04, 1.9, 1.05]} />
        <meshStandardMaterial color="#bae6fd" opacity={0.35} transparent roughness={0.1} />
      </mesh>

      {/* Porte avant vitrée entrouverte */}
      <group position={[0.55, 1.45, 0.58]} rotation={[0, -0.4, 0]}>
        <mesh castShadow position={[-0.55, 0, 0]}>
          <boxGeometry args={[1.1, 2.1, 0.05]} />
          <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
        </mesh>
        <mesh position={[-0.55, 0.1, 0]}>
          <boxGeometry args={[0.9, 1.7, 0.06]} />
          <meshStandardMaterial color="#bae6fd" opacity={0.35} transparent roughness={0.1} />
        </mesh>
      </group>

      {/* Téléphone mural rétro à l'intérieur */}
      <group position={[0, 1.35, -0.45]}>
        {/* Boîtier mural noir */}
        <mesh castShadow position={[0, 0, 0]}>
          <boxGeometry args={[0.26, 0.42, 0.12]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
        {/* Cadran argenté */}
        <mesh position={[0, -0.05, 0.07]}>
          <cylinderGeometry args={[0.07, 0.07, 0.02, 16]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Combiné téléphonique rouge rétro */}
        <mesh castShadow position={[-0.18, 0.05, 0.08]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.08, 0.32, 0.08]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.4} />
        </mesh>
      </group>

      {/* Toiture dôme bombée typique de la cabine rouge */}
      <mesh castShadow position={[0, 2.7, 0]}>
        <boxGeometry args={[1.34, 0.18, 1.34]} />
        <meshStandardMaterial color="#dc2626" roughness={0.3} />
      </mesh>
      <mesh castShadow position={[0, 2.85, 0]}>
        <cylinderGeometry args={[0.55, 0.65, 0.22, 16]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.3} />
      </mesh>
      {/* Couronne dorée au sommet */}
      <mesh position={[0, 3.02, 0]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Éclairage intérieur chaleureux de la cabine */}
      <pointLight position={[0, 2.4, 0]} intensity={isNear ? 2.4 : 1.6} distance={6} color="#fef08a" />

      <Html position={[0, 3.8, 0]} center distanceFactor={20}>
        <div className={`building-tag ${isNear ? 'active' : ''}`} onClick={onZoneClick}>
          <span className="dot" style={{ backgroundColor: '#ef4444' }} />
          <span>Zone 6 · Cabine de Contact & CV</span>
        </div>
      </Html>
    </group>
  );
}

// Scène Principale de la Forêt Continue
export default function ForestScene({ 
  avatarPosition, 
  onPathClick, 
  onOpenZone,
  activeNearZone 
}) {
  // Génération procédurale déterministe des arbres et lanternes de la forêt
  const { trees, lanterns } = useMemo(() => {
    const treeList = [];
    const lanternList = [];

    // Lanternes le long du sentier tous les 10m en alternance gauche/droite
    for (let z = 0; z <= 112; z += 10) {
      const isLeft = (z / 10) % 2 === 0;
      lanternList.push({
        position: [isLeft ? -2.2 : 2.2, 0, z],
        rotation: isLeft ? Math.PI / 2 : -Math.PI / 2
      });
    }

    // Arbres bordant le sentier (de Z = -12 à Z = 125, hors sentier central)
    let seed = 42;
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    for (let z = -12; z <= 126; z += 4) {
      // Arbres côté gauche (X entre -16 et -3.5)
      for (let i = 0; i < 3; i++) {
        const x = -3.8 - random() * 12;
        const offsetZ = z + (random() - 0.5) * 3.5;
        // Éviter d'obstruer directement les pavillons
        if (Math.abs(offsetZ - 44) < 4 && x > -6) continue;
        if (Math.abs(offsetZ - 90) < 4 && x > -6) continue;

        const isPine = random() > 0.45;
        const scale = 0.75 + random() * 0.5;
        treeList.push({
          type: isPine ? 'pine' : 'broadleaf',
          position: [x, 0, offsetZ],
          scale
        });
      }

      // Arbres côté droit (X entre +3.5 et +16)
      for (let i = 0; i < 3; i++) {
        const x = 3.8 + random() * 12;
        const offsetZ = z + (random() - 0.5) * 3.5;
        // Éviter d'obstruer le pavillon Projets ou À propos
        if (Math.abs(offsetZ - 22) < 4 && x < 6.5) continue;
        if (Math.abs(offsetZ - 68) < 5 && x < 7.5) continue;

        const isPine = random() > 0.45;
        const scale = 0.75 + random() * 0.5;
        treeList.push({
          type: isPine ? 'pine' : 'broadleaf',
          position: [x, 0, offsetZ],
          scale
        });
      }
    }

    return { trees: treeList, lanterns: lanternList };
  }, []);

  const handleGroundPointerDown = (e) => {
    // Si on clique sur le sol / sentier, transmettre les coordonnées
    if (e.point && onPathClick) {
      onPathClick([e.point.x, 0, e.point.z]);
    }
  };

  return (
    <group>
      {/* 1. Éclairage d'ambiance forestière crépusculaire / professionnelle */}
      <ambientLight intensity={0.65} color="#e0f2fe" />
      <directionalLight
        castShadow
        position={[15, 28, 20]}
        intensity={1.2}
        color="#fef08a"
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
        shadow-bias={-0.0003}
      />
      <hemisphereLight skyColor="#0284c7" groundColor="#0f172a" intensity={0.4} />

      {/* Brume atmosphérique progressive pour la profondeur de champ */}
      <fog attach="fog" args={['#09121d', 30, 95]} />

      {/* 2. Sol forestier (herbe sombre, mousse & sous-bois) */}
      <mesh 
        receiveShadow 
        position={[0, -0.05, 55]} 
        rotation={[-Math.PI / 2, 0, 0]}
        onPointerDown={handleGroundPointerDown}
      >
        <planeGeometry args={[50, 160]} />
        <meshStandardMaterial color="#0f291e" roughness={0.9} />
      </mesh>

      {/* 3. Sentier principal continu (Dalles de pierre & gravier fin) */}
      <mesh 
        receiveShadow 
        position={[0, 0.01, 55]} 
        rotation={[-Math.PI / 2, 0, 0]}
        onPointerDown={handleGroundPointerDown}
      >
        <planeGeometry args={[3.6, 140]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>

      {/* Bordures du sentier en pierre ardoise */}
      <mesh position={[-1.85, 0.04, 55]}>
        <boxGeometry args={[0.15, 0.1, 140]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
      <mesh position={[1.85, 0.04, 55]}>
        <boxGeometry args={[0.15, 0.1, 140]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>

      {/* Jonctions / Chemins secondaires menant aux pavillons */}
      {/* Sentier vers À propos (Z=22, droite) */}
      <mesh position={[3.0, 0.015, 22]}>
        <boxGeometry args={[2.5, 0.05, 2.2]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
      {/* Sentier vers Compétences (Z=44, gauche) */}
      <mesh position={[-3.0, 0.015, 44]}>
        <boxGeometry args={[2.5, 0.05, 2.2]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
      {/* Sentier vers Projets (Z=68, droite) */}
      <mesh position={[3.2, 0.015, 68]}>
        <boxGeometry args={[2.8, 0.05, 3.0]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
      {/* Sentier vers Parcours (Z=90, gauche) */}
      <mesh position={[-2.8, 0.015, 90]}>
        <boxGeometry args={[2.2, 0.05, 2.4]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>

      {/* 4. Végétation : Arbres de la forêt */}
      {trees.map((t, idx) => (
        t.type === 'pine' ? (
          <PineTree key={idx} position={t.position} scale={t.scale} />
        ) : (
          <BroadleafTree key={idx} position={t.position} scale={t.scale} />
        )
      ))}

      {/* 5. Éclairage : Lanternes le long du sentier */}
      {lanterns.map((l, idx) => (
        <PathLantern key={idx} position={l.position} rotation={l.rotation} />
      ))}

      {/* 6. Les 6 Espaces de Découverte le long du sentier */}
      <WelcomeEntranceZone 
        onZoneClick={() => onOpenZone('home')}
        isNear={activeNearZone === 'home'}
      />

      <AboutPavilionZone 
        onZoneClick={() => onOpenZone('about')}
        isNear={activeNearZone === 'about'}
      />

      <SkillsPlazaZone 
        onZoneClick={() => onOpenZone('skills')}
        isNear={activeNearZone === 'skills'}
      />

      <ProjectsBuildingZone 
        onZoneClick={() => onOpenZone('projects')}
        isNear={activeNearZone === 'projects'}
      />

      <TimelinePathwayZone 
        onZoneClick={() => onOpenZone('timeline')}
        isNear={activeNearZone === 'timeline'}
      />

      <RedPhoneBoothZone 
        onZoneClick={() => onOpenZone('contact')}
        isNear={activeNearZone === 'contact'}
      />
    </group>
  );
}