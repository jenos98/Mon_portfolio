import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { STEPS_CONFIG } from '../data/worldData';

// 1. Contrôleur de Caméra Cinématique
export function CameraController({ activeStepIndex }) {
  const currentPos = useRef(new THREE.Vector3(0, 2.2, 5.2));
  const currentLookAt = useRef(new THREE.Vector3(0, 1.4, 0));

  const targetConfig = STEPS_CONFIG[activeStepIndex] || STEPS_CONFIG[0];
  const targetPos = new THREE.Vector3(...targetConfig.camera.position);
  const targetLook = new THREE.Vector3(...targetConfig.camera.target);

  useFrame((state, delta) => {
    // Interpolation cinématique douce de la position
    currentPos.current.lerp(targetPos, 0.045);
    state.camera.position.copy(currentPos.current);

    // Interpolation de la cible de regard
    currentLookAt.current.lerp(targetLook, 0.045);
    state.camera.lookAt(currentLookAt.current);
  });

  return null;
}

// 2. Personnage 3D d'Accompagnement (Sans visière, visage naturel, posture contemporaine)
export function CompanionCharacter({ activeStepIndex }) {
  const groupRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  const targetConfig = STEPS_CONFIG[activeStepIndex] || STEPS_CONFIG[0];
  const targetPos = targetConfig.characterPos;
  const targetRotY = targetConfig.characterRot[1];

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Déplacement fluide vers la position scénarisée de l'étape
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPos[0], 0.05);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPos[1], 0.05);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetPos[2], 0.05);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);

    // Animation naturelle de respiration et de présence vivante (Idle Breathing)
    const t = state.clock.elapsedTime;
    const breath = Math.sin(t * 1.8) * 0.015;

    if (groupRef.current) {
      groupRef.current.position.y += breath * 0.2;
    }
    if (headRef.current) {
      // Regard subtil et naturel vers la caméra
      headRef.current.rotation.y = Math.sin(t * 0.8) * 0.04;
      headRef.current.rotation.x = Math.sin(t * 1.2) * 0.02;
    }
    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.z = -0.05 + Math.sin(t * 1.5) * 0.02;
      rightArmRef.current.rotation.z = 0.05 - Math.sin(t * 1.5) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Ombre portée douce */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.5, 32]} />
        <meshBasicMaterial color="#000000" opacity={0.3} transparent />
      </mesh>

      {/* Corps & Silhouette de développeur moderne */}
      <group position={[0, 0.95, 0]}>
        {/* Veste zippée contemporaine bleu nuit */}
        <mesh castShadow position={[0, 0.12, 0]}>
          <boxGeometry args={[0.62, 0.72, 0.36]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} metalness={0.1} />
        </mesh>
        
        {/* Col zippé élégant */}
        <mesh position={[0, 0.44, 0.04]}>
          <boxGeometry args={[0.3, 0.12, 0.28]} />
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.25, 0.19]}>
          <boxGeometry args={[0.03, 0.38, 0.02]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Sac à dos minimaliste épuré */}
        <mesh castShadow position={[0, 0.16, -0.24]}>
          <boxGeometry args={[0.38, 0.46, 0.15]} />
          <meshStandardMaterial color="#334155" roughness={0.8} />
        </mesh>

        {/* Tête & Visage naturel (TOTALEMENT SANS VISIÈRE FACIALE) */}
        <group ref={headRef} position={[0, 0.68, 0]}>
          {/* Peau mate naturelle */}
          <mesh castShadow position={[0, 0, 0]}>
            <boxGeometry args={[0.42, 0.46, 0.4]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.6} />
          </mesh>

          {/* Yeux expressifs sombres */}
          <mesh position={[-0.1, 0.03, 0.21]}>
            <boxGeometry args={[0.08, 0.04, 0.02]} />
            <meshBasicMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0.1, 0.03, 0.21]}>
            <boxGeometry args={[0.08, 0.04, 0.02]} />
            <meshBasicMaterial color="#1e293b" />
          </mesh>

          {/* Sourcils */}
          <mesh position={[-0.1, 0.08, 0.21]}>
            <boxGeometry args={[0.09, 0.02, 0.02]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0.1, 0.08, 0.21]}>
            <boxGeometry args={[0.09, 0.02, 0.02]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>

          {/* Nez */}
          <mesh position={[0, -0.02, 0.22]}>
            <boxGeometry args={[0.05, 0.08, 0.05]} />
            <meshStandardMaterial color="#fdba74" roughness={0.6} />
          </mesh>

          {/* Chevelure contemporaine texturée sobre */}
          <mesh castShadow position={[0, 0.22, -0.02]}>
            <boxGeometry args={[0.45, 0.14, 0.43]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.18, 0.18]}>
            <boxGeometry args={[0.43, 0.08, 0.08]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>

          {/* Écouteurs discrets circum-auraux */}
          <mesh position={[0.23, 0.02, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.07, 16]} rotation={[0, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[-0.23, 0.02, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.07, 16]} rotation={[0, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <boxGeometry args={[0.48, 0.04, 0.06]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
          </mesh>
        </group>

        {/* Bras gauche */}
        <group ref={leftArmRef} position={[-0.38, 0.36, 0]}>
          <mesh castShadow position={[0, -0.26, 0]}>
            <boxGeometry args={[0.17, 0.54, 0.2]} />
            <meshStandardMaterial color="#1e293b" roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.58, 0]}>
            <sphereGeometry args={[0.085, 14, 14]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.6} />
          </mesh>
        </group>

        {/* Bras droit */}
        <group ref={rightArmRef} position={[0.38, 0.36, 0]}>
          <mesh castShadow position={[0, -0.26, 0]}>
            <boxGeometry args={[0.17, 0.54, 0.2]} />
            <meshStandardMaterial color="#1e293b" roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.58, 0]}>
            <sphereGeometry args={[0.085, 14, 14]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.6} />
          </mesh>
        </group>

        {/* Jambes & Sneakers contemporaines */}
        <group position={[-0.18, -0.36, 0]}>
          <mesh castShadow position={[0, -0.28, 0]}>
            <boxGeometry args={[0.19, 0.56, 0.22]} />
            <meshStandardMaterial color="#0f172a" roughness={0.8} />
          </mesh>
          <mesh castShadow position={[0, -0.58, 0.05]}>
            <boxGeometry args={[0.2, 0.12, 0.34]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.63, 0.05]}>
            <boxGeometry args={[0.21, 0.04, 0.35]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
        </group>

        <group position={[0.18, -0.36, 0]}>
          <mesh castShadow position={[0, -0.28, 0]}>
            <boxGeometry args={[0.19, 0.56, 0.22]} />
            <meshStandardMaterial color="#0f172a" roughness={0.8} />
          </mesh>
          <mesh castShadow position={[0, -0.58, 0.05]}>
            <boxGeometry args={[0.2, 0.12, 0.34]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.63, 0.05]}>
            <boxGeometry args={[0.21, 0.04, 0.35]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

// 3. Podium 3D du Projet Sélectionné (Dans l'étape Projets)
function ProjectStageMesh({ selectedProjectId }) {
  const orbRef = useRef();

  useFrame((state, delta) => {
    if (orbRef.current) {
      orbRef.current.rotation.y += delta * 0.8;
    }
  });

  return (
    <group position={[0, 0, -0.4]}>
      {/* Piédestal sculptural contemporain */}
      <mesh castShadow receiveShadow position={[0, 0.25, 0]}>
        <cylinderGeometry args={[1.5, 1.8, 0.5, 32]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.51, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.4, 1.48, 32]} />
        <meshBasicMaterial color="#38bdf8" opacity={0.5} transparent />
      </mesh>

      {/* Rendu spécifique selon le projet sélectionné */}
      {selectedProjectId === 'monarc' && (
        <group position={[0, 1.35, 0]} ref={orbRef}>
          <mesh castShadow>
            <sphereGeometry args={[0.45, 24, 24]} />
            <meshStandardMaterial color="#a855f7" emissive="#7c3aed" emissiveIntensity={0.5} roughness={0.2} />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[0.7, 0.02, 12, 32]} />
            <meshBasicMaterial color="#c084fc" opacity={0.8} transparent />
          </mesh>
        </group>
      )}

      {selectedProjectId === 'trademind-ai' && (
        <group position={[0, 1.35, 0]}>
          <mesh castShadow position={[-0.2, 0.15, 0]}>
            <boxGeometry args={[0.18, 0.6, 0.18]} />
            <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.7} />
          </mesh>
          <mesh castShadow position={[0.2, -0.1, 0]}>
            <boxGeometry args={[0.18, 0.45, 0.18]} />
            <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.7} />
          </mesh>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 1.2, 8]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.8} />
          </mesh>
        </group>
      )}

      {selectedProjectId === 'monexamen' && (
        <group position={[0, 1.3, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.7, 0.9, 0.08]} />
            <meshStandardMaterial color="#38bdf8" roughness={0.3} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.15, 0.05]}>
            <boxGeometry args={[0.45, 0.06, 0.02]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, -0.05, 0.05]}>
            <boxGeometry args={[0.45, 0.06, 0.02]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      )}

      {selectedProjectId === 'iot-embedded' && (
        <group position={[0, 1.2, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.8, 0.12, 0.8]} />
            <meshStandardMaterial color="#065f46" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.15, 0]}>
            <boxGeometry args={[0.4, 0.06, 0.4]} />
            <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.8} />
          </mesh>
        </group>
      )}
    </group>
  );
}

// 4. Scène d'Arrière-Plan Studio Contemporain
export default function CinematicScene({ activeStepIndex, selectedProjectId }) {
  const isProjectsStep = activeStepIndex === 3;

  return (
    <group>
      {/* Contrôleur cinématique de la caméra */}
      <CameraController activeStepIndex={activeStepIndex} />

      {/* Éclairage architectural haut de gamme */}
      <ambientLight intensity={0.55} color="#f8fafc" />
      <directionalLight
        castShadow
        position={[6, 12, 8]}
        intensity={1.25}
        color="#fffbeb"
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
      />
      <pointLight position={[-4, 4, 3]} intensity={0.6} color="#38bdf8" />
      <pointLight position={[4, 2, -2]} intensity={0.4} color="#a855f7" />

      {/* Ciel & brouillard élégant */}
      <fog attach="fog" args={['#0b1329', 10, 26]} />

      {/* Sol architectural du studio contemporain */}
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[35, 35]} />
        <meshStandardMaterial color="#0b1329" roughness={0.85} />
      </mesh>

      {/* Dalle circulaire centrale en béton mat */}
      <mesh receiveShadow position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.2, 48]} />
        <meshStandardMaterial color="#111c38" roughness={0.7} />
      </mesh>

      {/* Anneau délicat en pierre sombre */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.15, 4.25, 48]} />
        <meshBasicMaterial color="#1e293b" />
      </mesh>

      {/* Personnage 3D d'accompagnement (présent dans les scènes clés) */}
      <CompanionCharacter activeStepIndex={activeStepIndex} />

      {/* Scénographie 3D spécifique pour la Galerie des Projets */}
      {isProjectsStep && (
        <ProjectStageMesh selectedProjectId={selectedProjectId} />
      )}
    </group>
  );
}
