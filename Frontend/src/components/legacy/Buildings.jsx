import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

// 1. L'Immeuble Principal des Projets (Tour à 4 niveaux contemporaine)
function ProjectTowerBuilding({ data, isNear }) {
  const elevatorRef = useRef();
  const doorRef = useRef();

  useFrame((state) => {
    // Ascenseur panoramique extérieur qui glisse de bas en haut
    if (elevatorRef.current) {
      const cycle = Math.sin(state.clock.elapsedTime * 0.7) * 0.5 + 0.5;
      elevatorRef.current.position.y = 1.2 + cycle * 6.6;
    }
    // Porte d'entrée coulissante à l'approche
    if (doorRef.current) {
      const targetX = isNear ? -0.85 : 0;
      doorRef.current.position.x = THREE.MathUtils.lerp(doorRef.current.position.x, targetX, 0.1);
    }
  });

  return (
    <group position={data.position} rotation={data.rotation}>
      {/* Anneau discret d'accueil au sol */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.6, 3.85, 48]} />
        <meshBasicMaterial color={isNear ? "#38bdf8" : "#334155"} opacity={isNear ? 0.8 : 0.25} transparent />
      </mesh>

      {/* RDC (Niveau 0 : MonExamen) */}
      <mesh castShadow receiveShadow position={[0, 1.6, 0]}>
        <boxGeometry args={[4.8, 3.2, 4.8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>
      {/* Niveau 1 : MONARC */}
      <mesh castShadow receiveShadow position={[0, 4.4, 0]}>
        <boxGeometry args={[4.2, 2.8, 4.2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} />
      </mesh>
      {/* Niveau 2 : TradeMind AI */}
      <mesh castShadow receiveShadow position={[0, 6.8, 0]}>
        <boxGeometry args={[3.6, 2.4, 3.6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>
      {/* Niveau 3 : IoT & Robotique (Rooftop contemporain) */}
      <mesh castShadow receiveShadow position={[0, 8.7, 0]}>
        <boxGeometry args={[2.8, 1.8, 2.8]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} />
      </mesh>

      {/* Grandes baies vitrées contemporaines en verre teinté */}
      <mesh position={[0, 4.4, 2.15]}>
        <boxGeometry args={[3.4, 1.8, 0.08]} />
        <meshStandardMaterial color="#38bdf8" opacity={0.35} transparent roughness={0.1} />
      </mesh>
      <mesh position={[0, 6.8, 1.85]}>
        <boxGeometry args={[2.8, 1.5, 0.08]} />
        <meshStandardMaterial color="#38bdf8" opacity={0.35} transparent roughness={0.1} />
      </mesh>
      <mesh position={[0, 8.7, 1.45]}>
        <boxGeometry args={[2.0, 1.1, 0.08]} />
        <meshStandardMaterial color="#38bdf8" opacity={0.35} transparent roughness={0.1} />
      </mesh>

      {/* Colonne de l'ascenseur extérieur sur le flanc droit */}
      <mesh position={[2.55, 4.9, 0]}>
        <boxGeometry args={[0.15, 9.2, 0.9]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Cabine d'ascenseur panoramique */}
      <group ref={elevatorRef} position={[2.65, 1.2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.85, 1.1, 0.85]} />
          <meshStandardMaterial color="#e2e8f0" opacity={0.5} transparent roughness={0.1} />
        </mesh>
        <pointLight intensity={0.9} distance={3.5} color="#e0f2fe" />
      </group>

      {/* Porte coulissante d'entrée au RDC */}
      <group position={[0, 1.1, 2.45]}>
        <mesh ref={doorRef} position={[0, 0, 0]}>
          <boxGeometry args={[1.5, 2.2, 0.06]} />
          <meshStandardMaterial color="#334155" roughness={0.3} />
        </mesh>
      </group>

      {/* Éclairage intérieur doux de bienvenue */}
      {isNear && (
        <pointLight position={[0, 1.5, 2.2]} intensity={1.8} distance={5} color="#f8fafc" />
      )}

      {/* Couronnement architectural minimaliste */}
      <mesh position={[0, 9.8, 0]}>
        <boxGeometry args={[1.2, 0.3, 1.2]} />
        <meshStandardMaterial color="#334155" metalness={0.8} />
      </mesh>
      <mesh position={[0, 10.4, 0]}>
        <cylinderGeometry args={[0.03, 0.05, 1.2, 8]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} />
      </mesh>

      <Html position={[0, 11.2, 0]} center distanceFactor={18}>
        <div className={`building-tag ${isNear ? 'active' : ''}`}>
          <span className="dot" style={{ backgroundColor: "#38bdf8" }} />
          <span>{data.name}</span>
        </div>
      </Html>
    </group>
  );
}

// 2. Le Pavillon Recherche IA — MONARC
function AiLabBuilding({ data, isNear }) {
  const orbRef = useRef();
  const doorRef = useRef();

  useFrame((state, delta) => {
    if (orbRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.06;
      orbRef.current.scale.set(pulse, pulse, pulse);
    }
    if (doorRef.current) {
      const targetRot = isNear ? -Math.PI / 2.4 : 0;
      doorRef.current.rotation.y = THREE.MathUtils.lerp(doorRef.current.rotation.y, targetRot, 0.1);
    }
  });

  return (
    <group position={data.position} rotation={data.rotation}>
      {/* Anneau discret au sol */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.4, 3.65, 48]} />
        <meshBasicMaterial color={isNear ? "#a78bfa" : "#334155"} opacity={isNear ? 0.8 : 0.25} transparent />
      </mesh>

      {/* Structure principale : Pavillon hexagonal contemporain */}
      <mesh castShadow receiveShadow position={[0, 1.9, 0]}>
        <cylinderGeometry args={[2.8, 3.1, 3.8, 8]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Verrière contemporaine supérieure */}
      <mesh position={[0, 4.1, 0]}>
        <sphereGeometry args={[2.4, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#6366f1" opacity={0.45} transparent roughness={0.1} />
      </mesh>

      {/* Orbe de calcul IA sobre (Monochrome doux, non agressif) */}
      <group position={[0, 4.9, 0]}>
        <mesh ref={orbRef}>
          <sphereGeometry args={[0.55, 32, 32]} />
          <meshStandardMaterial color="#c084fc" emissive="#9333ea" emissiveIntensity={0.65} roughness={0.2} />
        </mesh>
        <pointLight intensity={1.5} distance={5} color="#c084fc" />
      </group>

      {/* Porte pivotante en verre */}
      <group position={[-0.65, 1.1, 2.75]} ref={doorRef}>
        <mesh position={[0.65, 0, 0]}>
          <boxGeometry args={[1.3, 2.2, 0.08]} />
          <meshStandardMaterial color="#4338ca" opacity={0.8} transparent />
        </mesh>
      </group>

      {isNear && (
        <pointLight position={[0, 1.5, 2.5]} intensity={1.5} distance={4.5} color="#a78bfa" />
      )}

      <Html position={[0, 6.2, 0]} center distanceFactor={18}>
        <div className={`building-tag ${isNear ? 'active' : ''}`}>
          <span className="dot" style={{ backgroundColor: "#a78bfa" }} />
          <span>{data.name}</span>
        </div>
      </Html>
    </group>
  );
}

// 3. L'Atelier Systèmes Embarqués & Robotique
function EmbeddedLabBuilding({ data, isNear }) {
  const doorRef = useRef();

  useFrame(() => {
    if (doorRef.current) {
      const targetY = isNear ? 2.6 : 1.2;
      doorRef.current.position.y = THREE.MathUtils.lerp(doorRef.current.position.y, targetY, 0.1);
    }
  });

  return (
    <group position={data.position} rotation={data.rotation}>
      {/* Anneau discret au sol */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.2, 3.45, 48]} />
        <meshBasicMaterial color={isNear ? "#34d399" : "#334155"} opacity={isNear ? 0.8 : 0.25} transparent />
      </mesh>

      {/* Corps du bâtiment : Atelier moderne avec toiture shed profilée */}
      <mesh castShadow receiveShadow position={[0, 1.9, 0]}>
        <boxGeometry args={[5.2, 3.8, 4.2]} />
        <meshStandardMaterial color="#064e3b" roughness={0.5} />
      </mesh>

      {/* Toiture shed contemporaine */}
      <mesh castShadow position={[0, 4.1, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[2.9, 2.9, 4.3]} />
        <meshStandardMaterial color="#047857" roughness={0.4} />
      </mesh>

      {/* Panneaux solaires intégrés foncés */}
      <mesh position={[-1.25, 4.7, 0]} rotation={[0, 0, -0.42]}>
        <boxGeometry args={[1.5, 0.06, 3.2]} />
        <meshStandardMaterial color="#0c4a6e" metalness={0.7} roughness={0.25} />
      </mesh>

      {/* Porte d'accès industrielle contemporaine coulissante verticalement */}
      <mesh ref={doorRef} position={[0, 1.2, 2.15]}>
        <boxGeometry args={[2.4, 2.4, 0.08]} />
        <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
      </mesh>

      {isNear && (
        <pointLight position={[0, 1.5, 2.2]} intensity={1.6} distance={4.5} color="#34d399" />
      )}

      {/* Baie vitrée latérale révélant l'atelier intérieur */}
      <mesh position={[1.8, 1.8, 2.15]}>
        <boxGeometry args={[1.2, 1.4, 0.05]} />
        <meshStandardMaterial color="#6ee7b7" opacity={0.35} transparent roughness={0.1} />
      </mesh>

      <Html position={[0, 5.8, 0]} center distanceFactor={16}>
        <div className={`building-tag ${isNear ? 'active' : ''}`}>
          <span className="dot" style={{ backgroundColor: "#34d399" }} />
          <span>{data.name}</span>
        </div>
      </Html>
    </group>
  );
}

// 4. L'Espace Échange & Contact (Pavillon contemporain bois & verre, remplaçant la cabine rouge)
function ContactPavilionBuilding({ data, isNear }) {
  const doorRef = useRef();

  useFrame(() => {
    if (doorRef.current) {
      const targetRot = isNear ? -Math.PI / 2.3 : 0;
      doorRef.current.rotation.y = THREE.MathUtils.lerp(doorRef.current.rotation.y, targetRot, 0.1);
    }
  });

  return (
    <group position={data.position} rotation={data.rotation}>
      {/* Anneau discret au sol */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.6, 2.85, 48]} />
        <meshBasicMaterial color={isNear ? "#38bdf8" : "#334155"} opacity={isNear ? 0.8 : 0.25} transparent />
      </mesh>

      {/* Dalle de base en béton architectural */}
      <mesh castShadow receiveShadow position={[0, 0.15, 0]}>
        <boxGeometry args={[3.2, 0.3, 3.2]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>

      {/* Montants fins en bois lamellé et acier contemporain */}
      <mesh castShadow position={[-1.4, 1.6, -1.4]}>
        <boxGeometry args={[0.15, 2.8, 0.15]} />
        <meshStandardMaterial color="#78350f" roughness={0.6} />
      </mesh>
      <mesh castShadow position={[1.4, 1.6, -1.4]}>
        <boxGeometry args={[0.15, 2.8, 0.15]} />
        <meshStandardMaterial color="#78350f" roughness={0.6} />
      </mesh>
      <mesh castShadow position={[-1.4, 1.6, 1.4]}>
        <boxGeometry args={[0.15, 2.8, 0.15]} />
        <meshStandardMaterial color="#78350f" roughness={0.6} />
      </mesh>
      <mesh castShadow position={[1.4, 1.6, 1.4]}>
        <boxGeometry args={[0.15, 2.8, 0.15]} />
        <meshStandardMaterial color="#78350f" roughness={0.6} />
      </mesh>

      {/* Parois vitrées épurées */}
      <mesh position={[0, 1.6, -1.4]}>
        <boxGeometry args={[2.7, 2.6, 0.06]} />
        <meshStandardMaterial color="#38bdf8" opacity={0.3} transparent roughness={0.1} />
      </mesh>
      <mesh position={[-1.4, 1.6, 0]}>
        <boxGeometry args={[0.06, 2.6, 2.7]} />
        <meshStandardMaterial color="#38bdf8" opacity={0.3} transparent roughness={0.1} />
      </mesh>

      {/* Toiture plate en porte-à-faux contemporaine */}
      <mesh castShadow position={[0, 3.1, 0]}>
        <boxGeometry args={[3.6, 0.2, 3.6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>

      {/* Porte vitrée pivotante */}
      <group position={[0.4, 1.45, 1.42]} ref={doorRef}>
        <mesh position={[0.5, 0, 0]}>
          <boxGeometry args={[1.0, 2.4, 0.06]} />
          <meshStandardMaterial color="#64748b" opacity={0.5} transparent />
        </mesh>
      </group>

      {/* Pupitre de communication épuré à l'intérieur */}
      <mesh castShadow position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.3, 0.35, 1.1, 12]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.45, 0]} rotation={[0.4, 0, 0]}>
        <boxGeometry args={[0.5, 0.04, 0.35]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.2} emissive="#0284c7" emissiveIntensity={0.5} />
      </mesh>

      {isNear && (
        <pointLight position={[0, 2.0, 0]} intensity={1.4} distance={4} color="#f8fafc" />
      )}

      <Html position={[0, 4.2, 0]} center distanceFactor={14}>
        <div className={`building-tag ${isNear ? 'active' : ''}`}>
          <span className="dot" style={{ backgroundColor: "#38bdf8" }} />
          <span>{data.name}</span>
        </div>
      </Html>
    </group>
  );
}

export default function Buildings({ buildings, nearbyBuildingId }) {
  return (
    <group>
      {buildings.map((b) => {
        const isNear = nearbyBuildingId === b.id;

        switch (b.type) {
          case 'tower':
            return <ProjectTowerBuilding key={b.id} data={b} isNear={isNear} />;
          case 'ai_lab':
            return <AiLabBuilding key={b.id} data={b} isNear={isNear} />;
          case 'lab':
            return <EmbeddedLabBuilding key={b.id} data={b} isNear={isNear} />;
          case 'contact_pavilion':
            return <ContactPavilionBuilding key={b.id} data={b} isNear={isNear} />;
          default:
            return null;
        }
      })}
    </group>
  );
}
