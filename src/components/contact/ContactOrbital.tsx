"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import useCanvasDpr from "@/components/home/useCanvasDpr";
import { contactData } from "@/data/contactData";

type Rotation = [number, number, number];

function OrbitalPath({
  radius,
  rotation,
  color,
  opacity,
}: {
  radius: number;
  rotation: Rotation;
  color: string;
  opacity: number;
}) {
  return (
    <mesh rotation={rotation}>
      <torusGeometry args={[radius, 0.014, 8, 160]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.16}
        metalness={0.72}
        roughness={0.24}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

function OrbitingSatellite({
  reduceMotion,
  radius,
  speed,
  phase,
  size,
  rotation,
}: {
  reduceMotion: boolean;
  radius: number;
  speed: number;
  phase: number;
  size: number;
  rotation: Rotation;
}) {
  const satelliteRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(phase);

  useFrame((_, delta) => {
    if (reduceMotion || !satelliteRef.current) {
      return;
    }

    angleRef.current += delta * speed;
    satelliteRef.current.position.set(
      Math.cos(angleRef.current) * radius,
      Math.sin(angleRef.current) * radius,
      0,
    );
  });

  return (
    <group rotation={rotation}>
      <mesh
        ref={satelliteRef}
        position={[
          Math.cos(phase) * radius,
          Math.sin(phase) * radius,
          0,
        ]}
      >
        <sphereGeometry args={[size, 28, 28]} />
        <meshPhysicalMaterial
          color="#5F76B9"
          metalness={0.5}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </group>
  );
}

function OrbitalModel({ reduceMotion }: { reduceMotion: boolean }) {
  const modelRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);

  useFrame(({ pointer }, delta) => {
    if (reduceMotion || !modelRef.current) {
      return;
    }

    elapsedRef.current += delta;
    const time = elapsedRef.current;
    modelRef.current.rotation.y = time * 0.2 + pointer.x * 0.12;
    modelRef.current.rotation.x = Math.sin(time * 0.3) * 0.1 + pointer.y * 0.1;
    modelRef.current.rotation.z = Math.sin(time * 0.2) * 0.035;
  });

  const orbital = (
    <group ref={modelRef} scale={1.16}>
      <OrbitalPath
        radius={1.42}
        rotation={[1.12, 0.12, 0.12]}
        color={contactData.accentColor}
        opacity={0.82}
      />
      <OrbitalPath
        radius={1.52}
        rotation={[0.45, 0.82, -0.62]}
        color="#8497D6"
        opacity={0.72}
      />
      <OrbitalPath
        radius={1.64}
        rotation={[1.42, -0.32, 0.74]}
        color="#A1B0E4"
        opacity={0.64}
      />

      <mesh castShadow position={[0, 0, 0]}>
        <sphereGeometry args={[0.98, 64, 64]} />
        <meshPhysicalMaterial
          color={contactData.accentColor}
          metalness={0.38}
          roughness={0.2}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
          emissive="#3E568F"
          emissiveIntensity={0.12}
        />
      </mesh>

      <OrbitingSatellite
        reduceMotion={reduceMotion}
        radius={1.42}
        speed={0.32}
        phase={0.35}
        size={0.1}
        rotation={[1.12, 0.12, 0.12]}
      />
      <OrbitingSatellite
        reduceMotion={reduceMotion}
        radius={1.52}
        speed={-0.24}
        phase={2.25}
        size={0.075}
        rotation={[0.45, 0.82, -0.62]}
      />
      <OrbitingSatellite
        reduceMotion={reduceMotion}
        radius={1.64}
        speed={0.2}
        phase={4.5}
        size={0.085}
        rotation={[1.42, -0.32, 0.74]}
      />
      <OrbitingSatellite
        reduceMotion={reduceMotion}
        radius={1.42}
        speed={0.32}
        phase={3.65}
        size={0.06}
        rotation={[1.12, 0.12, 0.12]}
      />
      <OrbitingSatellite
        reduceMotion={reduceMotion}
        radius={1.52}
        speed={-0.24}
        phase={5.15}
        size={0.095}
        rotation={[0.45, 0.82, -0.62]}
      />
    </group>
  );

  return reduceMotion ? (
    orbital
  ) : (
    <Float
      speed={1}
      rotationIntensity={0.05}
      floatIntensity={0.16}
      floatingRange={[-0.12, 0.12]}
    >
      {orbital}
    </Float>
  );
}

export default function ContactOrbital() {
  const reduceMotion = Boolean(useReducedMotion());
  const dpr = useCanvasDpr();

  return (
    <div
      role="img"
      aria-label={contactData.illustrationLabel}
      className="relative mx-auto mt-5 aspect-[560/440] w-full max-w-[560px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(ellipse,rgba(113,136,210,0.16),transparent_68%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[5%] left-[18%] h-[8%] w-[64%] rounded-[50%] bg-[#8598D0]/30 blur-lg"
      />
      <Canvas
        aria-hidden="true"
        frameloop={reduceMotion ? "demand" : "always"}
        camera={{ position: [0, 0, 5.8], fov: 40 }}
        dpr={dpr}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.68} color="#DCE6FF" />
        <hemisphereLight args={["#FFFFFF", "#1D2D65", 0.75]} />
        <directionalLight
          position={[-3, 4, 5]}
          intensity={2.4}
          color="#FFFFFF"
        />
        <directionalLight
          position={[4, -2, 0]}
          intensity={1.8}
          color={contactData.accentColor}
        />
        <pointLight position={[0, 2, 3]} intensity={32} color="#DCE7FF" />
        <pointLight
          position={[-3, -1, -2]}
          intensity={24}
          color={contactData.accentColor}
        />
        <pointLight position={[2, -2, 1]} intensity={16} color="#334FAD" />
        <OrbitalModel reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
