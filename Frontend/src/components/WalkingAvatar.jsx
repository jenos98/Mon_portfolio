import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sound } from '../utils/audio';

export default function WalkingAvatar({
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

  // Position et cinématique interne
  const position = useRef(new THREE.Vector3(0, 0, 0));
  const targetRotation = useRef(0);
  const currentRotation = useRef(0);
  const walkTime = useRef(0);

  // Vitesse de déplacement équilibrée et réactive
  const SPEED = 8.5;

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    let moveX = 0;
    let moveZ = 0;

    // 1. Contrôles Clavier (ZQSD / WASD / Touches Fléchées)
    if (activeKeys && activeKeys.current) {
      if (activeKeys.current['KeyW'] || activeKeys.current['ArrowUp'] || activeKeys.current['KeyZ']) {
        moveZ += 1; // Avancer dans la forêt (vers Z croissant)
      }
      if (activeKeys.current['KeyS'] || activeKeys.current['ArrowDown']) {
        moveZ -= 1; // Reculer vers l'accueil
      }
      if (activeKeys.current['KeyA'] || activeKeys.current['ArrowLeft'] || activeKeys.current['KeyQ']) {
        moveX -= 1; // Déplacement latéral gauche
      }
      if (activeKeys.current['KeyD'] || activeKeys.current['ArrowRight']) {
        moveX += 1; // Déplacement latéral droit
      }
    }

    const isKeyboardActive = moveX !== 0 || moveZ !== 0;

    // 2. Déplacement physique autonome vers destination (clic sentier ou onglet de navbar)
    if (!isKeyboardActive && targetDestination) {
      const dx = targetDestination[0] - position.current.x;
      const dz = targetDestination[2] - position.current.z;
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

      // Orientation angulaire fluide vers la direction de marche
      targetRotation.current = Math.atan2(dirX, dirZ);

      // Déplacement physique du personnage
      position.current.x += dirX * SPEED * delta;
      position.current.z += dirZ * SPEED * delta;

      // Limites de collision adaptées au sentier et aux accès des pavillons
      // Zone 2 (À propos, Z=22, X jusqu'à +4.5)
      // Zone 3 (Compétences, Z=44, X jusqu'à -4.5)
      // Zone 4 (Projets, Z=68, X jusqu'à +5.2)
      // Zone 5 (Parcours, Z=90, X jusqu'à -4.5)
      // Zone 6 (Contact, Z=110, X entre -2.0 et +2.0)
      let minX = -2.8;
      let maxX = 2.8;

      const z = position.current.z;
      if (z >= 18 && z <= 26) maxX = 4.8;       // Accès Pavillon À propos
      if (z >= 40 && z <= 48) minX = -4.8;      // Accès Clairière Compétences
      if (z >= 63 && z <= 73) maxX = 5.2;       // Accès Immeuble Projets
      if (z >= 85 && z <= 95) minX = -4.6;      // Accès Allée Parcours
      if (z >= 106) {
        minX = -2.2;
        maxX = 2.2;
      }

      position.current.x = Math.max(minX, Math.min(maxX, position.current.x));
      position.current.z = Math.max(-5.0, Math.min(112.5, position.current.z));

      // Bruit de pas feutré réaliste
      sound.playStep();

      // Cycle cinématique de marche avec déhanchement et flexion naturelle
      walkTime.current += delta * 11;
      const swing = Math.sin(walkTime.current);

      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = swing * 0.68;
        rightLegRef.current.rotation.x = -swing * 0.68;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = -swing * 0.62;
        rightArmRef.current.rotation.x = swing * 0.62;
      }
      if (bodyRef.current) {
        // Amorti vertical et léger déhanchement latéral
        bodyRef.current.position.y = 0.96 + Math.abs(Math.sin(walkTime.current * 2)) * 0.05;
        bodyRef.current.rotation.z = Math.sin(walkTime.current) * 0.025;
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0.07, 0.1);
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
        bodyRef.current.position.y = THREE.MathUtils.lerp(bodyRef.current.position.y, 0.96, 0.15);
        bodyRef.current.rotation.z = THREE.MathUtils.lerp(bodyRef.current.rotation.z, 0, 0.15);
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0, 0.15);
      }
    }

    // Interpolation fluide de la rotation du corps
    let diff = targetRotation.current - currentRotation.current;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    currentRotation.current += diff * 0.18;

    groupRef.current.position.x = position.current.x;
    groupRef.current.position.z = position.current.z;
    groupRef.current.rotation.y = currentRotation.current;

    // 3. Caméra de suivi cinématique à la 3ème personne (vue arrière au-dessus de l'épaule)
    const targetCamX = position.current.x * 0.85;
    const targetCamY = 4.4;
    const targetCamZ = position.current.z - 7.0; // Positionnée en arrière le long de l'axe de progression Z

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.08);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.08);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.08);

    // Cible visuelle orientée vers l'avant du personnage
    const lookTarget = new THREE.Vector3(position.current.x, 1.35, position.current.z + 4.0);
    state.camera.lookAt(lookTarget);

    if (onPositionUpdate) {
      onPositionUpdate([position.current.x, position.current.y, position.current.z]);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 1. ÉCLAIRAGE DÉDIÉ DU PERSONNAGE (GARANTIT QU'IL SOIT PARFAITEMENT DÉTACHÉ ET VISIBLE) */}
      <pointLight position={[0, 2.6, 1.6]} intensity={1.6} distance={6.0} color="#f8fafc" />
      <pointLight position={[0, 2.2, -1.6]} intensity={0.8} distance={4.5} color="#38bdf8" />

      {/* Ombre portée douce au sol */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.55, 32]} />
        <meshBasicMaterial color="#000000" opacity={0.38} transparent />
      </mesh>

      {/* 2. CORPS & STRUCTURE DU PERSONNAGE */}
      <group ref={bodyRef} position={[0, 0.96, 0]}>
        {/* Veste bomber contemporaine (Bleu marine texturé sombre) */}
        <mesh castShadow position={[0, 0.12, 0]}>
          <boxGeometry args={[0.64, 0.74, 0.38]} />
          <meshStandardMaterial color="#1e293b" roughness={0.65} metalness={0.15} />
        </mesh>

        {/* Sous-couche : T-shirt / Sweat gris clair visible à l'encolure */}
        <mesh position={[0, 0.44, 0.06]}>
          <boxGeometry args={[0.28, 0.12, 0.28]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.7} />
        </mesh>

        {/* Fermeture éclair argentée et tirette métallique */}
        <mesh position={[0, 0.22, 0.20]}>
          <boxGeometry args={[0.025, 0.44, 0.015]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.38, 0.21]}>
          <boxGeometry args={[0.045, 0.06, 0.02]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
        </mesh>

        {/* Ourlet inférieur de la veste */}
        <mesh position={[0, -0.22, 0]}>
          <boxGeometry args={[0.65, 0.08, 0.39]} />
          <meshStandardMaterial color="#0f172a" roughness={0.8} />
        </mesh>

        {/* Sac à dos contemporain urbain */}
        <group position={[0, 0.16, -0.24]}>
          {/* Corps principal du sac */}
          <mesh castShadow position={[0, 0, 0]}>
            <boxGeometry args={[0.42, 0.48, 0.18]} />
            <meshStandardMaterial color="#334155" roughness={0.75} />
          </mesh>
          {/* Poche avant zippée */}
          <mesh castShadow position={[0, -0.06, -0.1]}>
            <boxGeometry args={[0.34, 0.26, 0.06]} />
            <meshStandardMaterial color="#1e293b" roughness={0.8} />
          </mesh>
          {/* Poignée supérieure */}
          <mesh position={[0, 0.27, 0]}>
            <boxGeometry args={[0.16, 0.04, 0.04]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          {/* Biais réfléchissant discret */}
          <mesh position={[0, -0.16, -0.13]}>
            <boxGeometry args={[0.28, 0.015, 0.01]} />
            <meshStandardMaterial color="#38bdf8" roughness={0.3} />
          </mesh>
        </group>

        {/* 3. TÊTE & VISAGE EXPRESSIF (SANS AUCUNE VISIÈRE FACIALE) */}
        <group ref={headRef} position={[0, 0.70, 0]}>
          {/* Cou naturel */}
          <mesh position={[0, -0.20, 0]}>
            <cylinderGeometry args={[0.12, 0.14, 0.16, 12]} />
            <meshStandardMaterial color="#fcd34d" roughness={0.6} />
          </mesh>

          {/* Tête anatomique sculptée */}
          <mesh castShadow position={[0, 0, 0]}>
            <boxGeometry args={[0.42, 0.44, 0.38]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.65} />
          </mesh>

          {/* Yeux expressifs avec sclérotique blanche et pupille sombre */}
          {/* Œil gauche */}
          <group position={[-0.1, 0.04, 0.20]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.08, 0.045, 0.01]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0.01, 0, 0.005]}>
              <boxGeometry args={[0.045, 0.045, 0.01]} />
              <meshBasicMaterial color="#0f172a" />
            </mesh>
          </group>
          {/* Œil droit */}
          <group position={[0.1, 0.04, 0.20]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.08, 0.045, 0.01]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[-0.01, 0, 0.005]}>
              <boxGeometry args={[0.045, 0.045, 0.01]} />
              <meshBasicMaterial color="#0f172a" />
            </mesh>
          </group>

          {/* Sourcils fins expressifs */}
          <mesh position={[-0.1, 0.09, 0.20]}>
            <boxGeometry args={[0.09, 0.02, 0.01]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0.1, 0.09, 0.20]}>
            <boxGeometry args={[0.09, 0.02, 0.01]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>

          {/* Nez soigné */}
          <mesh position={[0, -0.01, 0.21]}>
            <boxGeometry args={[0.05, 0.07, 0.04]} />
            <meshStandardMaterial color="#fdba74" roughness={0.6} />
          </mesh>

          {/* Bouche discrète */}
          <mesh position={[0, -0.09, 0.195]}>
            <boxGeometry args={[0.1, 0.015, 0.01]} />
            <meshBasicMaterial color="#d97706" />
          </mesh>

          {/* Oreilles anatomiques */}
          <mesh position={[-0.22, 0.01, 0]}>
            <boxGeometry args={[0.04, 0.1, 0.07]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.6} />
          </mesh>
          <mesh position={[0.22, 0.01, 0]}>
            <boxGeometry args={[0.04, 0.1, 0.07]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.6} />
          </mesh>

          {/* Chevelure texturée contemporaine (dégradé stylisé) */}
          <mesh castShadow position={[0, 0.22, -0.02]}>
            <boxGeometry args={[0.46, 0.16, 0.42]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.19, 0.18]}>
            <boxGeometry args={[0.44, 0.09, 0.08]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.27, 0.04]}>
            <boxGeometry args={[0.34, 0.06, 0.28]} />
            <meshStandardMaterial color="#1e293b" roughness={0.9} />
          </mesh>

          {/* Casque audio circum-aural discret */}
          <mesh position={[0.24, 0.01, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.06, 16]} rotation={[0, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[-0.24, 0.01, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.06, 16]} rotation={[0, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.26, 0]}>
            <boxGeometry args={[0.5, 0.04, 0.06]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>

        {/* 4. BRAS GAUCHE AVEC MAIN DÉTAILLÉE */}
        <group ref={leftArmRef} position={[-0.39, 0.36, 0]}>
          {/* Épaulette */}
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.11, 12, 12]} />
            <meshStandardMaterial color="#1e293b" roughness={0.7} />
          </mesh>
          {/* Manche de veste */}
          <mesh castShadow position={[0, -0.28, 0]}>
            <boxGeometry args={[0.17, 0.52, 0.2]} />
            <meshStandardMaterial color="#1e293b" roughness={0.7} />
          </mesh>
          {/* Poignet */}
          <mesh position={[0, -0.54, 0]}>
            <boxGeometry args={[0.14, 0.04, 0.16]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          {/* Main et pouce */}
          <mesh position={[0, -0.62, 0]}>
            <boxGeometry args={[0.12, 0.14, 0.14]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.6} />
          </mesh>
        </group>

        {/* 5. BRAS DROIT AVEC MAIN DÉTAILLÉE */}
        <group ref={rightArmRef} position={[0.39, 0.36, 0]}>
          {/* Épaulette */}
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.11, 12, 12]} />
            <meshStandardMaterial color="#1e293b" roughness={0.7} />
          </mesh>
          {/* Manche de veste */}
          <mesh castShadow position={[0, -0.28, 0]}>
            <boxGeometry args={[0.17, 0.52, 0.2]} />
            <meshStandardMaterial color="#1e293b" roughness={0.7} />
          </mesh>
          {/* Poignet */}
          <mesh position={[0, -0.54, 0]}>
            <boxGeometry args={[0.14, 0.04, 0.16]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          {/* Main et pouce */}
          <mesh position={[0, -0.62, 0]}>
            <boxGeometry args={[0.12, 0.14, 0.14]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.6} />
          </mesh>
        </group>
      </group>

      {/* 6. JAMBE GAUCHE & BASKET CONTEMPORAINE */}
      <group ref={leftLegRef} position={[-0.18, 0.72, 0]}>
        {/* Pantalon chino ardoise sombre */}
        <mesh castShadow position={[0, -0.32, 0]}>
          <boxGeometry args={[0.2, 0.64, 0.22]} />
          <meshStandardMaterial color="#0f172a" roughness={0.8} />
        </mesh>
        {/* Revers bas de pantalon */}
        <mesh position={[0, -0.61, 0]}>
          <boxGeometry args={[0.21, 0.04, 0.23]} />
          <meshStandardMaterial color="#1e293b" roughness={0.9} />
        </mesh>
        {/* Basket urbaine : tige sombre et empiècement bleu */}
        <mesh castShadow position={[0, -0.66, 0.05]}>
          <boxGeometry args={[0.22, 0.11, 0.32]} />
          <meshStandardMaterial color="#334155" roughness={0.6} />
        </mesh>
        {/* Semelle blanche texturée moderne */}
        <mesh position={[0, -0.71, 0.05]}>
          <boxGeometry args={[0.23, 0.04, 0.33]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.3} />
        </mesh>
        {/* Semelle d'usure inférieure */}
        <mesh position={[0, -0.73, 0.05]}>
          <boxGeometry args={[0.23, 0.01, 0.33]} />
          <meshStandardMaterial color="#0284c7" roughness={0.4} />
        </mesh>
      </group>

      {/* 7. JAMBE DROITE & BASKET CONTEMPORAINE */}
      <group ref={rightLegRef} position={[0.18, 0.72, 0]}>
        {/* Pantalon chino ardoise sombre */}
        <mesh castShadow position={[0, -0.32, 0]}>
          <boxGeometry args={[0.2, 0.64, 0.22]} />
          <meshStandardMaterial color="#0f172a" roughness={0.8} />
        </mesh>
        {/* Revers bas de pantalon */}
        <mesh position={[0, -0.61, 0]}>
          <boxGeometry args={[0.21, 0.04, 0.23]} />
          <meshStandardMaterial color="#1e293b" roughness={0.9} />
        </mesh>
        {/* Basket urbaine : tige sombre et empiècement bleu */}
        <mesh castShadow position={[0, -0.66, 0.05]}>
          <boxGeometry args={[0.22, 0.11, 0.32]} />
          <meshStandardMaterial color="#334155" roughness={0.6} />
        </mesh>
        {/* Semelle blanche texturée moderne */}
        <mesh position={[0, -0.71, 0.05]}>
          <boxGeometry args={[0.23, 0.04, 0.33]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.3} />
        </mesh>
        {/* Semelle d'usure inférieure */}
        <mesh position={[0, -0.73, 0.05]}>
          <boxGeometry args={[0.23, 0.01, 0.33]} />
          <meshStandardMaterial color="#0284c7" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}