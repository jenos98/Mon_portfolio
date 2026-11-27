import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Nuage architectural stylisé vaporeux
function Cloud({ position, speed = 0.4, scale = 1 }) {
  const ref = useRef();

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.position.x += delta * speed;
      if (ref.current.position.x > 40) {
        ref.current.position.x = -40;
      }
    }
  });

  return (
    <group ref={ref} position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.8, 12, 12]} />
        <meshStandardMaterial color="#cbd5e1" opacity={0.45} transparent roughness={0.9} />
      </mesh>
      <mesh position={[1.5, -0.2, 0.3]}>
        <sphereGeometry args={[1.3, 10, 10]} />
        <meshStandardMaterial color="#cbd5e1" opacity={0.45} transparent roughness={0.9} />
      </mesh>
      <mesh position={[-1.4, -0.1, -0.2]}>
        <sphereGeometry args={[1.4, 10, 10]} />
        <meshStandardMaterial color="#cbd5e1" opacity={0.45} transparent roughness={0.9} />
      </mesh>
    </group>
  );
}

// Végétation paysagère contemporaine : Arbre moderne
function ArchitecturalTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Tronc élancé mat */}
      <mesh castShadow position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.15, 0.22, 2.4, 8]} />
        <meshStandardMaterial color="#3e2723" roughness={0.9} />
      </mesh>
      {/* Feuillage étagé aux tons verts naturels mats */}
      <mesh castShadow position={[0, 2.6, 0]}>
        <coneGeometry args={[1.4, 1.8, 7]} />
        <meshStandardMaterial color="#14532d" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, 3.6, 0]}>
        <coneGeometry args={[1.1, 1.5, 7]} />
        <meshStandardMaterial color="#15803d" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, 4.4, 0]}>
        <coneGeometry args={[0.75, 1.2, 7]} />
        <meshStandardMaterial color="#166534" roughness={0.8} />
      </mesh>
    </group>
  );
}

// Massif de buisson géométrique contemporain
function Hedge({ position, scale = [1, 1, 1] }) {
  return (
    <mesh castShadow receiveShadow position={position} scale={scale}>
      <boxGeometry args={[1.4, 0.6, 0.6]} />
      <meshStandardMaterial color="#15803d" roughness={0.85} />
    </mesh>
  );
}

// Mobilier urbain contemporain : Banc public béton & bois
function Bench({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Piétements béton mat */}
      <mesh castShadow position={[-0.6, 0.22, 0]}>
        <boxGeometry args={[0.15, 0.44, 0.45]} />
        <meshStandardMaterial color="#475569" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0.6, 0.22, 0]}>
        <boxGeometry args={[0.15, 0.44, 0.45]} />
        <meshStandardMaterial color="#475569" roughness={0.8} />
      </mesh>
      {/* Assise lattes de bois contemporain */}
      <mesh castShadow position={[0, 0.44, 0]}>
        <boxGeometry args={[1.5, 0.08, 0.5]} />
        <meshStandardMaterial color="#78350f" roughness={0.7} />
      </mesh>
    </group>
  );
}

// Lampadaire architectural minimaliste
function ModernStreetLight({ position }) {
  return (
    <group position={position}>
      {/* Mât fin en acier gris anthracite */}
      <mesh castShadow position={[0, 1.9, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 3.8, 8]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Tête lumineuse horizontale profilée */}
      <mesh position={[0.25, 3.8, 0]}>
        <boxGeometry args={[0.65, 0.08, 0.18]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Diffuseur LED blanc chaud sobre (non éblouissant) */}
      <mesh position={[0.3, 3.74, 0]}>
        <boxGeometry args={[0.45, 0.02, 0.12]} />
        <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={0.6} />
      </mesh>
      {/* Éclairage ponctuel doux au sol */}
      <pointLight position={[0.3, 3.6, 0]} intensity={1.2} distance={8} color="#fef3c7" />
    </group>
  );
}

export default function World({ onFloorClick, clickMarker }) {
  return (
    <group>
      {/* Éclairage architectural haut de gamme */}
      <ambientLight intensity={0.55} color="#f8fafc" />
      <directionalLight
        castShadow
        position={[28, 38, 22]}
        intensity={1.35}
        color="#fffbeb"
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-32}
        shadow-camera-right={32}
        shadow-camera-top={32}
        shadow-camera-bottom={-32}
        shadow-bias={-0.0002}
      />

      {/* Ciel & profondeur de champ cinématique */}
      <fog attach="fog" args={['#0f172a', 26, 70]} />

      {/* Nuages dérivant au loin */}
      <Cloud position={[-22, 17, -18]} speed={0.5} scale={1.2} />
      <Cloud position={[14, 19, -24]} speed={0.4} scale={1.4} />
      <Cloud position={[-8, 16, 22]} speed={0.45} scale={1.1} />
      <Cloud position={[22, 18, 16]} speed={0.55} scale={1.3} />

      {/* Terrain principal de l'île (Esplanade & pelouses contemporaines) */}
      <mesh 
        receiveShadow 
        position={[0, -0.01, 0]} 
        rotation={[-Math.PI / 2, 0, 0]}
        onPointerDown={(e) => {
          e.stopPropagation();
          if (onFloorClick) onFloorClick(e.point);
        }}
      >
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#0f172a" roughness={0.92} />
      </mesh>

      {/* Digue minérale ceinturant l'île (Fini le cercle néon criard) */}
      <mesh position={[0, -0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[29.8, 30.6, 48]} />
        <meshStandardMaterial color="#334155" roughness={0.8} />
      </mesh>
      {/* Eau calme et sombre en contrebas */}
      <mesh position={[0, -0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial color="#070f26" roughness={0.2} metalness={0.6} />
      </mesh>

      {/* Marqueur discret d'onde au sol quand on clique */}
      {clickMarker && (
        <mesh position={[clickMarker.x, 0.03, clickMarker.z]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.25, 0.45, 32]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.65} />
        </mesh>
      )}

      {/* Agora centrale (Point de départ / Hub d'accueil contemporain) */}
      <mesh receiveShadow position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[5.2, 48]} />
        <meshStandardMaterial color="#1e293b" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.1, 5.25, 48]} />
        <meshStandardMaterial color="#475569" roughness={0.6} />
      </mesh>

      {/* Stèle centrale d'accueil et d'orientation */}
      <group position={[0, 0, 0]}>
        <mesh castShadow position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.55, 0.7, 0.9, 8]} />
          <meshStandardMaterial color="#334155" roughness={0.7} />
        </mesh>
        <mesh castShadow position={[0, 0.95, 0]}>
          <boxGeometry args={[0.6, 0.12, 0.6]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        {/* Prisme géométrique sobre flottant */}
        <mesh position={[0, 1.45, 0]}>
          <octahedronGeometry args={[0.28]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.2} metalness={0.4} />
        </mesh>
      </group>

      {/* Allées piétonnes contemporaines en béton architectural clair */}
      {/* Vers l'Immeuble des Projets (x: -13, z: -8) */}
      <mesh receiveShadow position={[-6.5, 0.015, -4]} rotation={[-Math.PI / 2, 0, Math.atan2(-8, -13) + Math.PI / 2]}>
        <planeGeometry args={[2.4, 15]} />
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>

      {/* Vers Pavillon IA MONARC (x: 12, z: -8) */}
      <mesh receiveShadow position={[6, 0.015, -4]} rotation={[-Math.PI / 2, 0, Math.atan2(-8, 12) + Math.PI / 2]}>
        <planeGeometry args={[2.4, 14]} />
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>

      {/* Vers Pavillon IoT & Robotique (x: -13, z: 10) */}
      <mesh receiveShadow position={[-6.5, 0.015, 5]} rotation={[-Math.PI / 2, 0, Math.atan2(10, -13) + Math.PI / 2]}>
        <planeGeometry args={[2.4, 16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>

      {/* Vers Kiosque Contact (x: 12, z: 10) */}
      <mesh receiveShadow position={[6, 0.015, 5]} rotation={[-Math.PI / 2, 0, Math.atan2(10, 12) + Math.PI / 2]}>
        <planeGeometry args={[2.4, 15]} />
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>

      {/* Parcelles paysagères végétales */}
      <mesh receiveShadow position={[-9, 0.012, -1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5, 4]} />
        <meshStandardMaterial color="#14532d" roughness={0.9} />
      </mesh>
      <mesh receiveShadow position={[9, 0.012, -1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5, 4]} />
        <meshStandardMaterial color="#14532d" roughness={0.9} />
      </mesh>

      {/* Éclairage architectural le long des axes */}
      <ModernStreetLight position={[3.6, 0, -2.2]} />
      <ModernStreetLight position={[-3.6, 0, -2.2]} />
      <ModernStreetLight position={[3.6, 0, 2.2]} />
      <ModernStreetLight position={[-3.6, 0, 2.2]} />
      <ModernStreetLight position={[0, 0, -6.5]} />

      {/* Arbres d'alignement contemporains */}
      <ArchitecturalTree position={[-9.5, 0, -2]} scale={1.15} />
      <ArchitecturalTree position={[-11, 0, 2]} scale={1.0} />
      <ArchitecturalTree position={[9.5, 0, -1.5]} scale={1.2} />
      <ArchitecturalTree position={[11, 0, 2.5]} scale={1.05} />
      <ArchitecturalTree position={[-4.5, 0, -13.5]} scale={1.1} />
      <ArchitecturalTree position={[4.5, 0, -13.5]} scale={1.0} />
      <ArchitecturalTree position={[-3.5, 0, 12]} scale={1.2} />
      <ArchitecturalTree position={[3.5, 0, 12]} scale={1.1} />
      <ArchitecturalTree position={[0, 0, 16.5]} scale={1.3} />

      {/* Haies paysagères taillées */}
      <Hedge position={[-7, 0.3, -3]} />
      <Hedge position={[7, 0.3, -3]} />
      <Hedge position={[-7, 0.3, 3]} />
      <Hedge position={[7, 0.3, 3]} />

      {/* Bancs publics contemporains */}
      <Bench position={[-4.5, 0, -0.5]} rotation={[0, Math.PI / 2, 0]} />
      <Bench position={[4.5, 0, -0.5]} rotation={[0, -Math.PI / 2, 0]} />
      <Bench position={[0, 0, 4.5]} rotation={[0, 0, 0]} />
    </group>
  );
}
