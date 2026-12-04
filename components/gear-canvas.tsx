"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { meshPhases } from "@/lib/gear-path";

/*
 * Par de engrenagens minimalistas, laranja sólido, sem peças centrais.
 * As duas usam o mesmo módulo de dente, então encaixam de verdade:
 * a rolagem gira a grande e a pequena responde no sentido oposto,
 * na proporção exata dos dentes.
 */

const ORANGE = "#E67817";
const ORANGE_DEEP = "#C95F0A";

const MODULE = 0.127; // raio primitivo / dentes × 2
const TOOTH = 0.11; // metade da altura do dente
const DEPTH = 0.3;

const BIG_TEETH = 14;
const SMALL_TEETH = 8;
const bigPitch = (MODULE * BIG_TEETH) / 2;
const smallPitch = (MODULE * SMALL_TEETH) / 2;

// A pequena fica embaixo à esquerda da grande (225°)
const TOWARDS = 225;
const phases = meshPhases(BIG_TEETH, SMALL_TEETH, TOWARDS);
const centerDistance = bigPitch + smallPitch + 0.08; // folga para os chanfros não se tocarem
const towardsRad = THREE.MathUtils.degToRad(TOWARDS);
const BIG_POS: [number, number, number] = [0.32, 0.3, 0];
const SMALL_POS: [number, number, number] = [
  BIG_POS[0] + Math.cos(towardsRad) * centerDistance,
  BIG_POS[1] + Math.sin(towardsRad) * centerDistance,
  -0.04,
];

function createGearGeometry(teeth: number, pitch: number, holeRadius: number) {
  const root = pitch - TOOTH;
  const tip = pitch + TOOTH;
  const radii = [root, root, tip, tip];
  const count = teeth * 4;
  const shape = new THREE.Shape();

  for (let index = 0; index < count; index += 1) {
    const angle = (index / count) * Math.PI * 2;
    const radius = radii[index % 4];
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, holeRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.018,
    bevelThickness: 0.03,
    curveSegments: 48,
  });
  // Só centraliza na profundidade: o eixo de giro tem que ficar exatamente no centro do furo
  geometry.translate(0, 0, -DEPTH / 2);
  return geometry;
}

function GearPair() {
  const rigRef = useRef<THREE.Group>(null);
  const bigRef = useRef<THREE.Mesh>(null);
  const smallRef = useRef<THREE.Mesh>(null);
  const spin = useRef(0);

  const bigGeometry = useMemo(() => createGearGeometry(BIG_TEETH, bigPitch, 0.3), []);
  const smallGeometry = useMemo(() => createGearGeometry(SMALL_TEETH, smallPitch, 0.15), []);

  useFrame((state, delta) => {
    const rig = rigRef.current;
    if (!rig || !bigRef.current || !smallRef.current) return;

    const smoothing = 1 - Math.exp(-4 * delta);

    // Giro: um respiro bem lento parado + o giro principal vindo da rolagem (descer = horário)
    const idle = state.clock.elapsedTime * 0.06;
    const target = -(window.scrollY * 0.0042) - idle;
    spin.current = THREE.MathUtils.lerp(spin.current, target, smoothing);

    bigRef.current.rotation.z = THREE.MathUtils.degToRad(phases.a) + spin.current;
    smallRef.current.rotation.z =
      THREE.MathUtils.degToRad(phases.b) - spin.current * phases.ratio;

    // Inclinação discreta seguindo o mouse
    rig.rotation.x = THREE.MathUtils.lerp(rig.rotation.x, -state.pointer.y * 0.22, smoothing);
    rig.rotation.y = THREE.MathUtils.lerp(rig.rotation.y, state.pointer.x * 0.3, smoothing);
  });

  return (
    <Float speed={0.9} rotationIntensity={0.05} floatIntensity={0.12}>
      <group ref={rigRef}>
        <mesh ref={bigRef} geometry={bigGeometry} position={BIG_POS}>
          <meshStandardMaterial color={ORANGE} metalness={0.18} roughness={0.42} />
        </mesh>
        <mesh ref={smallRef} geometry={smallGeometry} position={SMALL_POS}>
          <meshStandardMaterial color={ORANGE_DEEP} metalness={0.18} roughness={0.46} />
        </mesh>
      </group>
    </Float>
  );
}

export default function GearCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.6], fov: 38 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={
        <div className="absolute inset-0 grid place-items-center text-sm text-ink/60">
          Engrenagem PST
        </div>
      }
    >
      <ambientLight intensity={1.25} />
      <directionalLight color="#fff1e0" intensity={2.6} position={[2.5, 3, 4]} />
      <directionalLight color="#ffb36b" intensity={0.8} position={[-3, -2, 2]} />
      <GearPair />
    </Canvas>
  );
}
