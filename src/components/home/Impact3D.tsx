
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";
import useCanvasDpr from "./useCanvasDpr";

type ObjectType =
  | "finance"
  | "network"
  | "globe"
  | "structure";

interface Props {
  type: ObjectType;
  active: boolean;
}

interface AnimatedObjectProps extends Props {
  reduceMotion: boolean;
}

function FinanceObject() {
  return (
    <group rotation={[0.2, -0.4, 0.1]}>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          position={[(i - 1) * 0.75, -0.3 + i * 0.2, 0]}
        >
          <boxGeometry args={[0.58, 0.7 + i * 0.5, 0.58]} />
          <meshStandardMaterial
            color={i === 2 ? "#00D9FF" : "#2563EB"}
            metalness={0.65}
            roughness={0.22}
          />
        </mesh>
      ))}
    </group>
  );
}

function NetworkObject() {
  const points: [number, number, number][] = [
    [0, 0, 0],
    [-1.1, 0.7, 0],
    [1.1, 0.7, 0],
    [-0.8, -0.9, 0.4],
    [0.9, -0.9, 0.4],
    [0, 1.25, -0.5],
  ];

  return (
    <group>
      {points.map((point, i) => (
        <mesh key={i} position={point}>
          <icosahedronGeometry args={[i === 0 ? 0.35 : 0.2, 1]} />
          <meshStandardMaterial
            color={i === 0 ? "#00D9FF" : "#3B82F6"}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>
      ))}

      {points.slice(1).map((point, i) => {
        const start = new THREE.Vector3(...points[0]);
        const end = new THREE.Vector3(...point);
        const direction = end.clone().sub(start);
        const midpoint = start.clone().add(end).multiplyScalar(0.5);

        return (
          <mesh
            key={i}
            position={midpoint}
            quaternion={new THREE.Quaternion().setFromUnitVectors(
              new THREE.Vector3(0, 1, 0),
              direction.clone().normalize()
            )}
          >
            <cylinderGeometry
              args={[0.018, 0.018, direction.length(), 8]}
            />
            <meshStandardMaterial color="#7DD3FC" />
          </mesh>
        );
      })}
    </group>
  );
}

function GlobeObject() {
  return (
    <group rotation={[0.2, 0, -0.15]}>
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial
          color="#123B76"
          metalness={0.65}
          roughness={0.2}
          wireframe
        />
      </mesh>

      <mesh rotation={[0.5, 0.3, 0]}>
        <torusGeometry args={[1.45, 0.025, 12, 100]} />
        <meshStandardMaterial
          color="#00D9FF"
          emissive="#007BFF"
          emissiveIntensity={0.7}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.95, 32, 32]} />
        <meshStandardMaterial
          color="#123C75"
          transparent
          opacity={0.65}
          metalness={0.5}
        />
      </mesh>
    </group>
  );
}

function StructureObject() {
  return (
    <group rotation={[0.3, 0.5, 0.1]}>
      <mesh>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color="#3B82F6"
          wireframe
          metalness={0.7}
        />
      </mesh>

      <mesh rotation={[0.5, 0.2, 0.3]}>
        <octahedronGeometry args={[0.65, 0]} />
        <meshStandardMaterial
          color="#00D9FF"
          metalness={0.7}
          roughness={0.15}
        />
      </mesh>
    </group>
  );
}

function AnimatedObject({
  type,
  active,
  reduceMotion,
}: AnimatedObjectProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reduceMotion || !group.current) return;

    const targetX = active ? state.pointer.y * 0.2 : 0;
    const targetY = active ? state.pointer.x * 0.3 : 0;

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      3,
      delta
    );

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      3,
      delta
    );
  });

  const model = (
    <>
      {type === "finance" && <FinanceObject />}
      {type === "network" && <NetworkObject />}
      {type === "globe" && <GlobeObject />}
      {type === "structure" && <StructureObject />}
    </>
  );

  return (
    <group ref={group}>
      {reduceMotion ? (
        model
      ) : (
        <Float
          speed={1.2}
          rotationIntensity={0.12}
          floatIntensity={0.25}
        >
          {model}
        </Float>
      )}
    </group>
  );
}

export default function Impact3D({ type, active }: Props) {
  const reduceMotion = useReducedMotion();
  const dpr = useCanvasDpr();

  return (
    <Canvas
      frameloop={reduceMotion ? "demand" : "always"}
      camera={{ position: [0, 0, 5], fov: 40 }}
      dpr={dpr}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={1.6} />
      <directionalLight
        position={[3, 4, 5]}
        intensity={3}
        color="#FFFFFF"
      />
      <pointLight
        position={[-3, 1, 2]}
        intensity={18}
        color="#3B82F6"
      />

      <AnimatedObject
        type={type}
        active={active}
        reduceMotion={Boolean(reduceMotion)}
      />
    </Canvas>
  );
}
