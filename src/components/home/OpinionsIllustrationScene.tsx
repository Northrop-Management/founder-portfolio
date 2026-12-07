"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import type { OpinionArtwork } from "@/data/opinions";
import useCanvasDpr from "./useCanvasDpr";

type Props = {
  artwork: OpinionArtwork;
};

const governanceShieldShape = new THREE.Shape();
governanceShieldShape.moveTo(0, 0.95);
governanceShieldShape.lineTo(0.7, 0.57);
governanceShieldShape.lineTo(0.57, -0.13);
governanceShieldShape.quadraticCurveTo(0.42, -0.67, 0, -0.92);
governanceShieldShape.quadraticCurveTo(-0.42, -0.67, -0.57, -0.13);
governanceShieldShape.lineTo(-0.7, 0.57);
governanceShieldShape.closePath();

function Connector({
  start,
  end,
}: {
  start: [number, number, number];
  end: [number, number, number];
}) {
  const startVector = new THREE.Vector3(...start);
  const endVector = new THREE.Vector3(...end);
  const direction = endVector.clone().sub(startVector);

  return (
    <mesh
      position={startVector.clone().add(endVector).multiplyScalar(0.5)}
      quaternion={new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        direction.clone().normalize(),
      )}
    >
      <cylinderGeometry args={[0.018, 0.018, direction.length(), 12]} />
      <meshStandardMaterial color="#AAB6C7" metalness={0.75} roughness={0.28} />
    </mesh>
  );
}

function Sculpture({ artwork }: Props) {
  switch (artwork) {
    case "institution":
      return (
        <group rotation={[0.04, -0.22, 0]}>
          <RoundedBox
            args={[2.2, 0.12, 1.05]}
            radius={0.04}
            smoothness={4}
            position={[0, -0.87, 0]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#8F9EB3"
              metalness={0.74}
              roughness={0.3}
              clearcoat={0.45}
            />
          </RoundedBox>
          <RoundedBox
            args={[1.42, 1.45, 0.82]}
            radius={0.045}
            smoothness={4}
            position={[-0.18, -0.12, 0]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#AAB7C8"
              metalness={0.58}
              roughness={0.27}
              clearcoat={0.55}
            />
          </RoundedBox>
          <RoundedBox
            args={[1.82, 0.12, 1.12]}
            radius={0.04}
            smoothness={4}
            position={[-0.14, 0.7, 0]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#D3DCE7"
              metalness={0.7}
              roughness={0.22}
              clearcoat={0.65}
            />
          </RoundedBox>
          {[-0.55, -0.18, 0.19].map((x) =>
            [-0.38, 0.02, 0.42].map((y) => (
              <RoundedBox
                key={`${x}-${y}`}
                args={[0.25, 0.25, 0.035]}
                radius={0.018}
                smoothness={3}
                position={[x, y, 0.43]}
              >
                <meshPhysicalMaterial
                  color="#C9D8EA"
                  metalness={0.12}
                  roughness={0.15}
                  transmission={0.72}
                  thickness={0.22}
                  clearcoat={1}
                />
              </RoundedBox>
            )),
          )}
          <RoundedBox
            args={[0.48, 0.74, 0.58]}
            radius={0.035}
            smoothness={3}
            position={[0.82, -0.47, -0.06]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#7489AD"
              metalness={0.66}
              roughness={0.25}
            />
          </RoundedBox>
        </group>
      );
    case "trust":
      return (
        <group rotation={[0.03, -0.14, 0]}>
          <mesh position={[0, 0.1, 0.08]} rotation={[0.18, 0.3, 0.08]} castShadow>
            <octahedronGeometry args={[0.72, 1]} />
            <meshPhysicalMaterial
              color="#D8E3F0"
              metalness={0.08}
              roughness={0.12}
              transmission={0.78}
              thickness={0.7}
              clearcoat={1}
            />
          </mesh>
          <Connector start={[-0.96, -0.68, 0.05]} end={[-0.22, -0.08, 0.18]} />
          <Connector start={[0.96, -0.68, 0.05]} end={[0.22, -0.08, 0.18]} />
          <Connector start={[0, -0.92, -0.18]} end={[0, -0.18, 0.12]} />
          <RoundedBox
            args={[1.72, 0.1, 0.62]}
            radius={0.05}
            smoothness={4}
            position={[0, -0.82, 0]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#899AB3"
              metalness={0.78}
              roughness={0.25}
            />
          </RoundedBox>
        </group>
      );
    case "founder":
      return (
        <group rotation={[0.04, -0.18, 0]}>
          <RoundedBox
            args={[0.18, 1.62, 0.24]}
            radius={0.04}
            smoothness={4}
            position={[-0.58, -0.08, 0]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#C9D3E0"
              metalness={0.78}
              roughness={0.24}
            />
          </RoundedBox>
          <RoundedBox
            args={[1.42, 0.16, 0.68]}
            radius={0.045}
            smoothness={4}
            position={[0.22, 0.58, 0]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#8497B7"
              metalness={0.7}
              roughness={0.24}
            />
          </RoundedBox>
          <RoundedBox
            args={[0.8, 0.66, 0.72]}
            radius={0.055}
            smoothness={4}
            position={[0.58, 0.12, 0.02]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#B5C1D0"
              metalness={0.54}
              roughness={0.28}
            />
          </RoundedBox>
          <RoundedBox
            args={[1.38, 0.12, 0.82]}
            radius={0.04}
            smoothness={4}
            position={[0, -0.92, 0]}
          >
            <meshStandardMaterial color="#91A1B8" metalness={0.72} roughness={0.3} />
          </RoundedBox>
        </group>
      );
    case "business":
      return (
        <group rotation={[0.03, -0.2, 0]}>
          {[0.25, -0.25].map((z, index) => (
            <mesh key={z} position={[0, -0.05, z]} castShadow>
              <torusGeometry args={[0.72, 0.065, 20, 72, Math.PI]} />
              <meshPhysicalMaterial
                color={index === 0 ? "#AAB7C8" : "#7F93B4"}
                metalness={0.76}
                roughness={0.23}
                clearcoat={0.75}
              />
            </mesh>
          ))}
          <RoundedBox
            args={[2.05, 0.14, 0.82]}
            radius={0.045}
            smoothness={4}
            position={[0, -0.08, 0]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#D1DBE7"
              metalness={0.62}
              roughness={0.24}
              clearcoat={0.65}
            />
          </RoundedBox>
          {[-0.48, 0, 0.48].map((x) => (
            <Connector start={[x, 0.54, 0]} end={[x, 0, 0.22]} key={x} />
          ))}
        </group>
      );
    case "leadership":
      return (
        <group rotation={[0.02, -0.18, 0]}>
          <RoundedBox
            args={[0.13, 1.62, 0.16]}
            radius={0.035}
            smoothness={4}
            position={[0, -0.05, 0]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#AEBACA"
              metalness={0.72}
              roughness={0.26}
            />
          </RoundedBox>
          <mesh position={[0, 0.78, 0]} castShadow>
            <sphereGeometry args={[0.16, 32, 32]} />
            <meshPhysicalMaterial
              color="#7C91B5"
              metalness={0.68}
              roughness={0.2}
            />
          </mesh>
          <RoundedBox
            args={[2.1, 0.12, 0.22]}
            radius={0.035}
            smoothness={4}
            position={[0, 0.62, 0]}
            rotation={[0, 0, -0.04]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#C5CFDC"
              metalness={0.78}
              roughness={0.22}
            />
          </RoundedBox>
          {[-0.78, 0.78].map((x, index) => (
            <group key={x}>
              <Connector start={[x, 0.56, 0]} end={[x, -0.52, 0]} />
              <mesh position={[x, -0.65, 0]} castShadow>
                <cylinderGeometry
                  args={[index === 0 ? 0.42 : 0.34, 0.42, 0.12, 48]}
                />
                <meshPhysicalMaterial
                  color={index === 0 ? "#BFCAD8" : "#8599BA"}
                  metalness={0.64}
                  roughness={0.25}
                />
              </mesh>
            </group>
          ))}
        </group>
      );
    case "economy":
      return (
        <group rotation={[0.04, -0.2, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.82, 48, 48]} />
            <meshPhysicalMaterial
              color="#8297BC"
              metalness={0.48}
              roughness={0.24}
              clearcoat={0.75}
            />
          </mesh>
          <mesh rotation={[0.65, 0.24, 0.22]}>
            <torusGeometry args={[0.94, 0.035, 16, 96]} />
            <meshPhysicalMaterial
              color="#D6E0EC"
              metalness={0.82}
              roughness={0.2}
            />
          </mesh>
          <mesh rotation={[1.34, -0.3, 0.12]}>
            <torusGeometry args={[0.92, 0.024, 12, 96]} />
            <meshPhysicalMaterial
              color="#AAB8CB"
              metalness={0.78}
              roughness={0.24}
            />
          </mesh>
          <mesh position={[0, -1.1, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.18, 0.42, 32]} />
            <meshPhysicalMaterial
              color="#AAB6C7"
              metalness={0.78}
              roughness={0.28}
            />
          </mesh>
          <mesh position={[0, -1.34, 0]} castShadow>
            <cylinderGeometry args={[0.54, 0.62, 0.1, 48]} />
            <meshPhysicalMaterial
              color="#899AB3"
              metalness={0.76}
              roughness={0.28}
            />
          </mesh>
        </group>
      );
    case "governance":
      return (
        <group rotation={[0.03, -0.16, 0]}>
          <mesh position={[-0.06, -0.04, 0]} castShadow>
            <extrudeGeometry
              args={[
                governanceShieldShape,
                {
                  depth: 0.16,
                  bevelEnabled: true,
                  bevelSegments: 3,
                  steps: 1,
                  bevelSize: 0.04,
                  bevelThickness: 0.04,
                },
              ]}
            />
            <meshPhysicalMaterial
              color="#B8C5D6"
              metalness={0.76}
              roughness={0.25}
              clearcoat={0.7}
            />
          </mesh>
          <mesh position={[-0.06, -0.04, 0.19]}>
            <shapeGeometry args={[governanceShieldShape]} />
            <meshPhysicalMaterial
              color="#7F94B8"
              metalness={0.52}
              roughness={0.28}
            />
          </mesh>
          <RoundedBox
            args={[1.58, 0.12, 0.56]}
            radius={0.045}
            smoothness={4}
            position={[-0.06, -1.02, 0]}
          >
            <meshPhysicalMaterial
              color="#8D9DB4"
              metalness={0.72}
              roughness={0.28}
            />
          </RoundedBox>
        </group>
      );
  }
}

function FloatingSculpture({ artwork }: Props) {
  const group = useRef<THREE.Group>(null);
  const reduceMotion = Boolean(useReducedMotion());

  useFrame((state, delta) => {
    const object = group.current;
    if (!object || reduceMotion) return;

    object.rotation.x = THREE.MathUtils.damp(
      object.rotation.x,
      state.pointer.y * 0.08,
      2.5,
      delta,
    );
    object.rotation.y = THREE.MathUtils.damp(
      object.rotation.y,
      state.pointer.x * 0.11,
      2.5,
      delta,
    );
  });

  const model = (
    <group ref={group}>
      <Sculpture artwork={artwork} />
    </group>
  );

  return reduceMotion ? (
    model
  ) : (
    <Float speed={0.55} rotationIntensity={0.035} floatIntensity={0.12}>
      {model}
    </Float>
  );
}

export default function OpinionsIllustrationScene({ artwork }: Props) {
  const reduceMotion = Boolean(useReducedMotion());
  const dpr = useCanvasDpr();

  return (
    <Canvas
      frameloop={reduceMotion ? "demand" : "always"}
      dpr={dpr}
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      }}
    >
      <ambientLight intensity={1.7} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#FFFFFF" />
      <directionalLight
        position={[-4, 1, 3]}
        intensity={1.2}
        color="#DCE6F5"
      />
      <pointLight position={[-3, -2, 3]} intensity={1.3} color="#8EA6D2" />
      <FloatingSculpture artwork={artwork} />
    </Canvas>
  );
}
