'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Mission } from '@/entities/mission/model/mission';

interface GameSceneProps {
  missions: Mission[];
  selectedMissionId: string | null;
  onSelectMission: (missionId: string) => void;
}

function SceneContent({
  missions,
  selectedMissionId,
  onSelectMission,
}: GameSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [keys, setKeys] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      setKeys((current) => ({ ...current, [event.key.toLowerCase()]: true }));
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      setKeys((current) => ({ ...current, [event.key.toLowerCase()]: false }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const movementSpeed = 3.6;
    const forward = Number(keys['w'] || keys['arrowup']);
    const backward = Number(keys['s'] || keys['arrowdown']);
    const left = Number(keys['a'] || keys['arrowleft']);
    const right = Number(keys['d'] || keys['arrowright']);

    if (forward - backward !== 0 || left - right !== 0) {
      const moveX = (right - left) * movementSpeed * delta;
      const moveZ = (forward - backward) * movementSpeed * delta;
      groupRef.current.position.x += moveX;
      groupRef.current.position.z += moveZ;
    }
  });

  const floorColor = useMemo(() => new THREE.Color('#0f172a'), []);

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 10, 7]} intensity={1.2} />
      <group ref={groupRef}>
        {/* Head */}
        <mesh position={[0, 1.2, 0]} castShadow>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial color="#f8fafc" emissive="#2563eb" emissiveIntensity={0.15} />
        </mesh>
        {/* Neck connector */}
        <mesh position={[0, 0.85, 0]}>
          <cylinderGeometry args={[0.08, 0.1, 0.35, 8]} />
          <meshStandardMaterial color="#e5e7eb" />
        </mesh>
        {/* Body */}
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[0.28, 0.5, 0.2]} />
          <meshStandardMaterial color="#3b82f6" emissive="#2563eb" emissiveIntensity={0.2} />
        </mesh>
        {/* Left Arm */}
        <mesh position={[-0.3, 0.65, 0]} rotation={[0, 0, 0.3]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.45, 8]} />
          <meshStandardMaterial color="#e5e7eb" />
        </mesh>
        {/* Right Arm */}
        <mesh position={[0.3, 0.65, 0]} rotation={[0, 0, -0.3]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.45, 8]} />
          <meshStandardMaterial color="#e5e7eb" />
        </mesh>
        {/* Left Leg */}
        <mesh position={[-0.1, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.5, 8]} />
          <meshStandardMaterial color="#1f2937" />
        </mesh>
        {/* Right Leg */}
        <mesh position={[0.1, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.5, 8]} />
          <meshStandardMaterial color="#1f2937" />
        </mesh>
        {/* Shadow under feet */}
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.4, 24]} />
          <meshBasicMaterial color="#1d4ed8" transparent opacity={0.2} />
        </mesh>
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color={floorColor} />
      </mesh>

      <gridHelper args={[12, 12, '#64748b', '#334155']} />

      {missions.map((mission) => {
        const isSelected = selectedMissionId === mission.id;
        return (
          <Float key={mission.id} speed={1.4} rotationIntensity={0.2} floatIntensity={0.4}>
            <group>
              {/* Selection glow ring */}
              {isSelected && (
                <mesh position={[mission.position[0], mission.position[1], mission.position[2]]} scale={1.3}>
                  <torusGeometry args={[0.65, 0.08, 16, 32]} />
                  <meshBasicMaterial color="#fbbf24" transparent opacity={0.8} />
                </mesh>
              )}
              {/* Main mission cube */}
              <mesh
                position={mission.position}
                onClick={() => onSelectMission(mission.id)}
                castShadow
                receiveShadow
                scale={isSelected ? 1.15 : 1}
              >
                <boxGeometry args={[1.1, 1.1, 1.1]} />
                <meshStandardMaterial
                  color={mission.accent}
                  emissive={isSelected ? mission.accent : '#0f172a'}
                  emissiveIntensity={isSelected ? 0.6 : 0.15}
                  wireframe={false}
                />
              </mesh>
              {/* Selection pulse outer ring */}
              {isSelected && (
                <mesh position={[mission.position[0], mission.position[1], mission.position[2]]} scale={1.6}>
                  <torusGeometry args={[0.65, 0.04, 16, 32]} />
                  <meshBasicMaterial color="#fbbf24" transparent opacity={0.4} />
                </mesh>
              )}
              <Html position={[mission.position[0], mission.position[1] + 1.2, mission.position[2]]} center>
                <div className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] transition ${
                  isSelected
                    ? 'border-yellow-400/80 bg-yellow-500/20 text-yellow-200'
                    : 'border-white/70 bg-slate-950/80 text-slate-100'
                }`}>
                  {mission.title}
                </div>
              </Html>
            </group>
          </Float>
        );
      })}
    </>
  );
}

export function GameScene({ missions, selectedMissionId, onSelectMission }: GameSceneProps) {
  return (
    <div className="h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-2xl shadow-cyan-900/20">
      <Canvas camera={{ position: [0, 4.8, 8.2], fov: 45 }}>
        <SceneContent
          missions={missions}
          selectedMissionId={selectedMissionId}
          onSelectMission={onSelectMission}
        />
        <OrbitControls enablePan enableZoom enableRotate maxDistance={11} minDistance={4.5} />
      </Canvas>
    </div>
  );
}
