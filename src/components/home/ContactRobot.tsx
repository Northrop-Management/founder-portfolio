
"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Center,
  Float,
  useGLTF,
  Environment,
} from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import useCanvasDpr from "./useCanvasDpr";

function RobotModel({
  reduceMotion,
}: {
  reduceMotion: boolean;
}) {
  const { scene } = useGLTF("/models/robot.glb");

  const robotRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reduceMotion || !robotRef.current) return;

    const time = state.clock.elapsedTime;

    // Slow left-right rotation
    robotRef.current.rotation.y =
      Math.sin(time * 0.3) * 0.3;

    // Very subtle tilt
    robotRef.current.rotation.z =
      Math.sin(time * 0.2) * 0.025;
  });

  const robot = (
    <group ref={robotRef}>
      <Center>
        <primitive
          object={scene}
          scale={0.06}
        />
      </Center>
    </group>
  );

  return reduceMotion ? (
    robot
  ) : (
    <Float
      speed={1.2}
      rotationIntensity={0.05}
      floatIntensity={0.35}
      floatingRange={[-0.12, 0.12]}
    >
      {robot}
    </Float>
  );
}

export default function ContactRobot() {
  const reduceMotion = useReducedMotion();
  const dpr = useCanvasDpr();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      <Canvas
        frameloop={reduceMotion ? "demand" : "always"}
        camera={{
          position: [0, 0, 9],
          fov: 42,
        }}
        dpr={dpr}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        style={{
          background: "transparent",
        }}
      >
        {/* Ambient lighting */}
        <ambientLight intensity={0.55} color="#AAB2BF" />

        {/* Main white light */}
        <directionalLight
          position={[3, 5, 5]}
          intensity={0.8}
          color="#C4CAD3"
        />

        {/* Electric blue light */}
        <pointLight
          position={[-3, 2, 3]}
          color="#7B8798"
          intensity={3.5}
          distance={12}
        />

        {/* Cyan rim light */}
        <pointLight
          position={[3, -2, -2]}
          color="#8C96A4"
          intensity={2.5}
          distance={12}
        />

        <Suspense fallback={null}>
          <RobotModel reduceMotion={Boolean(reduceMotion)} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/robot.glb");
