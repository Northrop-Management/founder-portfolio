
"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";

import type { PhilosophyObject } from "@/data/philosophy";
import useCanvasDpr from "./useCanvasDpr";

interface Props {
  type: PhilosophyObject;
  active: boolean;
}

interface ObjectModelProps extends Props {
  reduceMotion: boolean;
}

function ObjectModel({
  type,
  active,
  reduceMotion,
}: ObjectModelProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reduceMotion || !group) return;

    const object = group.current;
    if (!object) return;

    const targetX = active
      ? state.pointer.y * 0.25
      : 0;

    const targetY = active
      ? state.pointer.x * 0.35
      : 0;

    object.rotation.x = THREE.MathUtils.damp(
      object.rotation.x,
      targetX,
      3,
      delta
    );

    object.rotation.y = THREE.MathUtils.damp(
      object.rotation.y,
      targetY,
      3,
      delta
    );

    object.rotation.z += delta * 0.08;
  });

  const blue = "#3B82F6";
  const cyan = "#00D9FF";

  const model = (
    <>
        {/* 01: Floating layered cubes */}
        {type === "layers" && (
          <group rotation={[0.3, -0.4, 0]}>
            {[0, 1, 2].map((i) => (
              <mesh
                key={i}
                position={[0, (i - 1) * 0.55, 0]}
                rotation={[0, 0, i * 0.12]}
              >
                <boxGeometry args={[1.65, 0.25, 1.65]} />
                <meshPhysicalMaterial
                  color={i === 1 ? cyan : blue}
                  metalness={0.75}
                  roughness={0.18}
                  clearcoat={1}
                />
              </mesh>
            ))}
          </group>
        )}

        {/* 02: Glass sphere */}
        {type === "sphere" && (
          <mesh>
            <icosahedronGeometry args={[1.2, 3]} />
            <MeshTransmissionMaterial
              color={blue}
              transmission={0.75}
              thickness={0.5}
              roughness={0.12}
              ior={1.3}
              chromaticAberration={0.04}
              backside
            />
          </mesh>
        )}

        {/* 03: Governance structure */}
        {type === "structure" && (
          <group>
            {[-0.8, 0, 0.8].map((x, i) => (
              <mesh
                key={i}
                position={[x, 0, 0]}
              >
                <cylinderGeometry
                  args={[0.17, 0.2, 2, 24]}
                />
                <meshStandardMaterial
                  color={i === 1 ? cyan : blue}
                  metalness={0.8}
                  roughness={0.2}
                />
              </mesh>
            ))}

            <mesh position={[0, 1.1, 0]}>
              <boxGeometry args={[2.5, 0.22, 0.8]} />
              <meshStandardMaterial
                color="#93C5FD"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>

            <mesh position={[0, -1.1, 0]}>
              <boxGeometry args={[2.6, 0.25, 0.9]} />
              <meshStandardMaterial
                color="#1E40AF"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </group>
        )}

        {/* 04: Connected leadership nodes */}
        {type === "network" && (
          <group>
            {[
              [-1, 0, 0],
              [1, 0, 0],
              [0, 1, 0],
              [0, -1, 0],
              [0, 0, 1],
            ].map((position, i) => (
              <mesh
                key={i}
                position={position as [number, number, number]}
              >
                <sphereGeometry args={[0.22, 24, 24]} />
                <meshStandardMaterial
                  color={i === 4 ? cyan : blue}
                  metalness={0.6}
                  roughness={0.2}
                  emissive={blue}
                  emissiveIntensity={0.15}
                />
              </mesh>
            ))}

            {[
              [[-1, 0, 0], [0, 1, 0]],
              [[1, 0, 0], [0, 1, 0]],
              [[-1, 0, 0], [0, -1, 0]],
              [[1, 0, 0], [0, -1, 0]],
              [[0, 1, 0], [0, 0, 1]],
              [[0, -1, 0], [0, 0, 1]],
            ].map(([start, end], i) => {
              const a = new THREE.Vector3(...start);
              const b = new THREE.Vector3(...end);
              const direction = b.clone().sub(a);

              return (
                <mesh
                  key={i}
                  position={a.clone().add(b).multiplyScalar(0.5)}
                  quaternion={new THREE.Quaternion().setFromUnitVectors(
                    new THREE.Vector3(0, 1, 0),
                    direction.clone().normalize()
                  )}
                >
                  <cylinderGeometry
                    args={[0.025, 0.025, direction.length(), 8]}
                  />
                  <meshStandardMaterial color="#60A5FA" />
                </mesh>
              );
            })}
          </group>
        )}

        {/* 05: Ascending blocks */}
        {type === "growth" && (
          <group rotation={[0.2, -0.3, 0]}>
            {[0.5, 0.9, 1.35, 1.8].map(
              (height, i) => (
                <mesh
                  key={i}
                  position={[
                    (i - 1.5) * 0.65,
                    -1 + height / 2,
                    0,
                  ]}
                >
                  <boxGeometry
                    args={[0.48, height, 0.55]}
                  />
                  <meshPhysicalMaterial
                    color={i === 3 ? cyan : blue}
                    metalness={0.8}
                    roughness={0.18}
                    clearcoat={1}
                  />
                </mesh>
              )
            )}
          </group>
        )}
    </>
  );

  return (
    <group ref={group}>
      {reduceMotion ? (
        model
      ) : (
        <Float
          speed={1.4}
          rotationIntensity={0.15}
          floatIntensity={0.35}
        >
          {model}
        </Float>
      )}
    </group>
  );
}

export default function Philosophy3D({
  type,
  active,
}: Props) {
  const reduceMotion = useReducedMotion();
  const dpr = useCanvasDpr();

  return (
    <div className="h-full w-full">
      <Canvas
        frameloop={reduceMotion ? "demand" : "always"}
        dpr={dpr}
        camera={{
          position: [0, 0, 5],
          fov: 40,
        }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        }}
      >
        <ambientLight intensity={1.5} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={3}
          color="#93C5FD"
        />

        <pointLight
          position={[-3, -2, 3]}
          intensity={25}
          color="#3B82F6"
        />

        <ObjectModel
          type={type}
          active={active}
          reduceMotion={Boolean(reduceMotion)}
        />
      </Canvas>
    </div>
  );
}
