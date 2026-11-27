import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sound } from '../utils/audio';

export default function Avatar({ 
  onPositionUpdate, 
  activeKeys, 
  targetDestination,
  onDestinationReached 
}) {
  const groupRef = useRef();
  const bodyRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const headRef = useRef();

  // Position et cinématique
  const position = useRef(new THREE.Vector3(0, 0, 0));
  const targetRotation = useRef(0);
  const currentRotation = useRef(0);
  const walkTime = useRef(0);

  // Vitesse de déplacement équilibrée
  const SPEED = 8.5;

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    let moveX = 0;
    let moveZ = 0;

    // 1. Contrôles Clavier (ZQSD / WASD / Flèches)
    if (activeKeys.current['KeyW'] || activeKeys.current['ArrowUp'] || activeKeys.current['KeyZ']) {
      moveZ -= 1;
    }
    if (activeKeys.current['KeyS'] || activeKeys.current['ArrowDown']) {
      moveZ += 1;
    }
    if (activeKeys.current['KeyA'] || activeKeys.current['ArrowLeft'] || activeKeys.current['KeyQ']) {
      moveX -= 1;
    }
    if (activeKeys.current['KeyD'] || activeKeys.current['ArrowRight']) {
      moveX += 1;
    }

    // 2. Contrôle Point & Click à la souris / tactile
    const isKeyboardActive = moveX !== 0 || moveZ !== 0;

    if (!isKeyboardActive && targetDestination) {
      const dx = targetDestination.x - position.current.x;
      const dz = targetDestination.z - position.current.z;
      const dist = Math.sqrt(dx * dx + dz * dz);

      if (dist > 0.35) {
        moveX = dx / dist;
        moveZ = dz / dist;
      } else {
        if (onDestinationReached) onDestinationReached();
      }
    }

    const isMoving = moveX !== 0 || moveZ !== 0;

    if (isMoving) {
      const length = Math.sqrt(moveX * moveX + moveZ * moveZ);
      const dirX = moveX / length;
      const dirZ = moveZ / length;

      // Angle de rotation ciblé
      targetRotation.current = Math.atan2(dirX, dirZ);

      // Déplacement
      position.current.x += dirX * SPEED * delta;
      position.current.z += dirZ * SPEED * delta;

      // Limites de l'île
      const MAP_LIMIT = 26;
      position.current.x = Math.max(-MAP_LIMIT, Math.min(MAP_LIMIT, position.current.x));
      position.current.z = Math.max(-MAP_LIMIT, Math.min(MAP_LIMIT, position.current.z));

      // Audio de marche doux
      sound.playStep();

      // Cycle cinématique de marche
      walkTime.current += delta * 11;
      const swing = Math.sin(walkTime.current);

      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = swing * 0.65;
        rightLegRef.current.rotation.x = -swing * 0.65;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = -swing * 0.6;
        rightArmRef.current.rotation.x = swing * 0.6;
      }
      if (bodyRef.current) {
        // Léger balancement vertical naturel et inclinaison du torse vers l'avant
        bodyRef.current.position.y = 0.95 + Math.abs(Math.sin(walkTime.current * 2)) * 0.05;
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0.08, 0.1);
      }
    } else {
      // Retour fluide à la posture au repos
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, 0.15);
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, 0.15);
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, 0.15);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, 0.15);
      }
      if (bodyRef.current) {
        bodyRef.current.position.y = THREE.MathUtils.lerp(bodyRef.current.position.y, 0.95, 0.15);
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0, 0.15);
      }
    }

    // Interpolation fluide de la rotation du personnage
    let diff = targetRotation.current - currentRotation.current;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    currentRotation.current += diff * 0.18;

    groupRef.current.position.x = position.current.x;
    groupRef.current.position.z = position.current.z;
    groupRef.current.rotation.y = currentRotation.current;

    // Caméra de suivi 3ème personne fluide et élégante
    const targetCamX = position.current.x;
    const targetCamY = 10.5;
    const targetCamZ = position.current.z + 13.5;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.075);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.075);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.075);

    const lookTarget = new THREE.Vector3(position.current.x, 1.25, position.current.z);
    state.camera.lookAt(lookTarget);

    if (onPositionUpdate) {
      onPositionUpdate(position.current, currentRotation.current);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Ombre portée douce et nette au sol */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.55, 32]} />
        <meshBasicMaterial color="#000000" opacity={0.32} transparent />
      </mesh>

      {/* Corps & Membres */}
      <group ref={bodyRef} position={[0, 0.95, 0]}>
        {/* Torse : Veste / Vêtement contemporain de développeur (Bleu marine sobre) */}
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

        {/* Sac à dos contemporain épuré (Gris ardoise mat, zéro diode/néon) */}
        <mesh castShadow position={[0, 0.16, -0.24]}>
          <boxGeometry args={[0.38, 0.46, 0.15]} />
          <meshStandardMaterial color="#334155" roughness={0.8} />
        </mesh>

        {/* Tête & Visage naturel (SANS AUCUNE VISIÈRE FACIALE) */}
        <group ref={headRef} position={[0, 0.68, 0]}>
          {/* Tête anatomique avec peau naturelle */}
          <mesh castShadow position={[0, 0, 0]}>
            <boxGeometry args={[0.42, 0.46, 0.4]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.6} />
          </mesh>

          {/* Yeux expressifs et naturels */}
          <mesh position={[-0.1, 0.03, 0.21]}>
            <boxGeometry args={[0.08, 0.04, 0.02]} />
            <meshBasicMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0.1, 0.03, 0.21]}>
            <boxGeometry args={[0.08, 0.04, 0.02]} />
            <meshBasicMaterial color="#1e293b" />
          </mesh>

          {/* Sourcils fins */}
          <mesh position={[-0.1, 0.08, 0.21]}>
            <boxGeometry args={[0.09, 0.02, 0.02]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0.1, 0.08, 0.21]}>
            <boxGeometry args={[0.09, 0.02, 0.02]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>

          {/* Nez discret */}
          <mesh position={[0, -0.02, 0.22]}>
            <boxGeometry args={[0.05, 0.08, 0.05]} />
            <meshStandardMaterial color="#fdba74" roughness={0.6} />
          </mesh>

          {/* Coiffure moderne texturée (Brun foncé/ardoise sobre) */}
          <mesh castShadow position={[0, 0.22, -0.02]}>
            <boxGeometry args={[0.45, 0.14, 0.43]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.18, 0.18]}>
            <boxGeometry args={[0.43, 0.08, 0.08]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>

          {/* Casque audio circum-aural discret contemporain */}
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
          {/* Main naturelle */}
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
          {/* Main naturelle */}
          <mesh position={[0, -0.58, 0]}>
            <sphereGeometry args={[0.085, 14, 14]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.6} />
          </mesh>
        </group>

        {/* Jambe gauche (Pantalon moderne coupe ajustée sombre) */}
        <group ref={leftLegRef} position={[-0.18, -0.36, 0]}>
          <mesh castShadow position={[0, -0.28, 0]}>
            <boxGeometry args={[0.19, 0.56, 0.22]} />
            <meshStandardMaterial color="#0f172a" roughness={0.8} />
          </mesh>
          {/* Sneaker moderne sobre (Semelle blanche, corps sombre) */}
          <mesh castShadow position={[0, -0.58, 0.05]}>
            <boxGeometry args={[0.2, 0.12, 0.34]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.63, 0.05]}>
            <boxGeometry args={[0.21, 0.04, 0.35]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
        </group>

        {/* Jambe droite */}
        <group ref={rightLegRef} position={[0.18, -0.36, 0]}>
          <mesh castShadow position={[0, -0.28, 0]}>
            <boxGeometry args={[0.19, 0.56, 0.22]} />
            <meshStandardMaterial color="#0f172a" roughness={0.8} />
          </mesh>
          {/* Sneaker moderne */}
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
