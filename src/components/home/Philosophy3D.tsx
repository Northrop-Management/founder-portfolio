"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";

import type { PhilosophyObjectType } from "@/data/philosophy.data";
import useCanvasDpr from "./useCanvasDpr";
import PhilosophyThemeObject from "./PhilosophyThemeObject";

interface ObjectModelProps {
  type: PhilosophyObjectType;
  active: boolean;
  reduceMotion: boolean;
  upright: boolean;
}

const chessKingProfile = [
  new THREE.Vector2(0, -0.78),
  new THREE.Vector2(0.42, -0.78),
  new THREE.Vector2(0.34, -0.64),
  new THREE.Vector2(0.26, -0.42),
  new THREE.Vector2(0.2, -0.1),
  new THREE.Vector2(0.31, 0.04),
  new THREE.Vector2(0.26, 0.16),
  new THREE.Vector2(0.17, 0.28),
  new THREE.Vector2(0.25, 0.4),
  new THREE.Vector2(0.13, 0.54),
  new THREE.Vector2(0.13, 0.78),
  new THREE.Vector2(0.27, 0.82),
  new THREE.Vector2(0.27, 0.92),
  new THREE.Vector2(0, 0.92),
];

const pawnProfile = [
  new THREE.Vector2(0, -0.45),
  new THREE.Vector2(0.22, -0.45),
  new THREE.Vector2(0.17, -0.3),
  new THREE.Vector2(0.12, -0.08),
  new THREE.Vector2(0.2, 0.04),
  new THREE.Vector2(0.16, 0.14),
  new THREE.Vector2(0.23, 0.22),
  new THREE.Vector2(0.14, 0.3),
  new THREE.Vector2(0, 0.3),
];

function ChessPiece({
  king = false,
  position,
}: {
  king?: boolean;
  position: [number, number, number];
}) {
  return (
    <mesh position={position} castShadow>
      <latheGeometry args={[king ? chessKingProfile : pawnProfile, 32]} />
      {king ? (
        <meshPhysicalMaterial
          color="#6381CE"
          metalness={0.45}
          roughness={0.2}
          clearcoat={1}
        />
      ) : (
        <meshPhysicalMaterial
          color="#DCEBFF"
          metalness={0.08}
          roughness={0.12}
          transmission={0.82}
          thickness={0.6}
          transparent
          opacity={0.75}
          clearcoat={1}
        />
      )}
    </mesh>
  );
}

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
      <cylinderGeometry args={[0.012, 0.012, direction.length(), 8]} />
      <meshStandardMaterial color="#9AB8FF" transparent opacity={0.62} />
    </mesh>
  );
}

function GlassCubeFrame({ size = 1.65 }: { size?: number }) {
  const half = size / 2;
  const thickness = 0.055;
  const bars: Array<{
    position: [number, number, number];
    scale: [number, number, number];
  }> = [];

  for (const x of [-half, half]) {
    for (const z of [-half, half]) {
      bars.push({
        position: [x, 0, z],
        scale: [thickness, size, thickness],
      });
    }
  }
  for (const y of [-half, half]) {
    for (const z of [-half, half]) {
      bars.push({
        position: [0, y, z],
        scale: [size, thickness, thickness],
      });
    }
    for (const x of [-half, half]) {
      bars.push({
        position: [x, y, 0],
        scale: [thickness, thickness, size],
      });
    }
  }

  return (
    <group>
      {bars.map((bar, index) => (
        <mesh key={index} position={bar.position} scale={bar.scale}>
          <boxGeometry />
          <meshPhysicalMaterial
            color="#DCEBFF"
            metalness={0.08}
            roughness={0.12}
            transmission={0.72}
            thickness={0.45}
            transparent
            opacity={0.62}
            clearcoat={1}
          />
        </mesh>
      ))}
    </group>
  );
}

function ObjectModel({
  type,
  active,
  reduceMotion,
  upright,
}: ObjectModelProps) {
  const group = useRef<THREE.Group>(null);
  const invalidate = useThree((state) => state.invalidate);
  const keepUpright =
    type === "india" ||
    type === "comfort" ||
    type === "competition" ||
    type === "standards";

  useLayoutEffect(() => {
    const object = group.current;
    if (!object) return;

    if (upright) object.rotation.set(0, 0, 0);
    object.scale.setScalar(1);
    if (upright) object.position.set(0, 0, 0);
    const bounds = new THREE.Box3().setFromObject(object);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const largestDimension = Math.max(size.x, size.y, size.z);

    if (largestDimension > 0) {
      const uniformScale = (upright ? 3 : 2.5) / largestDimension;
      object.scale.setScalar(uniformScale);
      if (upright) {
        object.position.set(
          -center.x * uniformScale,
          -center.y * uniformScale,
          -center.z * uniformScale,
        );
      }
    }
    invalidate();
  }, [invalidate, type, upright]);

  useFrame((state, delta) => {
    const object = group.current;
    if (!object || reduceMotion || !active || upright) return;

    object.rotation.x = THREE.MathUtils.damp(
      object.rotation.x,
      state.pointer.y * 0.12,
      2.5,
      delta,
    );
    object.rotation.y = THREE.MathUtils.damp(
      object.rotation.y,
      state.pointer.x * 0.16,
      2.5,
      delta,
    );
    if (keepUpright) {
      object.rotation.z = 0;
    } else {
      object.rotation.z += delta * 0.035;
    }
  });

  const model = (
    <group ref={group}>
      {upright ? (
        <PhilosophyThemeObject
          type={type}
          active={active}
          reduceMotion={reduceMotion}
        />
      ) : (
        <>
      {type === "competence" && (
        <group rotation={upright ? [0, 0, 0] : [0.28, -0.2, 0.1]}>
          <mesh
            position={[-0.32, 0, 0]}
            rotation={upright ? [0, 0, 0] : [0.18, 0.2, 0]}
          >
            <torusGeometry args={[0.9, 0.105, 28, 96]} />
            <meshPhysicalMaterial
              color="#527FDF"
              metalness={0.5}
              roughness={0.18}
              clearcoat={1}
            />
          </mesh>
          <mesh
            position={[0.32, 0.06, 0.12]}
            rotation={upright ? [0, 0, 0] : [1.15, 0.28, 0.6]}
          >
            <torusGeometry args={[0.82, 0.09, 28, 96]} />
            <meshPhysicalMaterial
              color="#DCEBFF"
              metalness={0.05}
              roughness={0.1}
              transmission={0.82}
              thickness={0.8}
              transparent
              opacity={0.8}
              clearcoat={1}
            />
          </mesh>
        </group>
      )}

      {type === "building" && (
        <group rotation={upright ? [0, 0, 0] : [0.18, -0.32, 0]}>
          {[
            { x: -0.7, y: -0.5, z: 0, scale: [0.72, 0.7, 0.68] },
            { x: 0.05, y: -0.5, z: 0.15, scale: [0.72, 0.7, 0.72] },
            { x: 0.8, y: -0.5, z: 0, scale: [0.68, 0.7, 0.68] },
            { x: -0.35, y: 0.28, z: 0, scale: [0.68, 0.82, 0.72] },
            { x: 0.42, y: 0.3, z: 0.12, scale: [0.72, 1.12, 0.72] },
            { x: 0.05, y: 1.05, z: -0.08, scale: [0.62, 0.55, 0.62] },
          ].map((block, index) => (
            <mesh
              key={index}
              position={[block.x, block.y, block.z]}
              scale={block.scale as [number, number, number]}
              castShadow
            >
              <boxGeometry args={[1, 1, 1]} />
              <meshPhysicalMaterial
                color={index % 2 === 0 ? "#6381CE" : "#DCEBFF"}
                metalness={index % 2 === 0 ? 0.35 : 0.08}
                roughness={0.18}
                transmission={index % 2 === 0 ? 0.12 : 0.72}
                thickness={0.55}
                transparent={index % 2 !== 0}
                opacity={index % 2 === 0 ? 1 : 0.68}
                clearcoat={1}
              />
            </mesh>
          ))}
        </group>
      )}

      {type === "competition" && (
        <group rotation={upright ? [0, 0, 0] : [0, -0.18, 0]}>
          {[
            [-1.25, -0.82, -0.1],
            [-0.8, -0.82, -0.35],
            [-0.42, -0.82, -0.05],
            [0.42, -0.82, -0.05],
            [0.84, -0.82, -0.3],
            [1.25, -0.82, -0.05],
          ].map((position, index) => (
            <ChessPiece
              key={index}
              position={position as [number, number, number]}
            />
          ))}
          <ChessPiece king position={[0, -0.18, 0.1]} />
        </group>
      )}

      {type === "standards" && (
        <group rotation={upright ? [0, 0, 0] : [0.08, -0.24, 0]}>
          {[-1.05, -0.52, 0, 0.52, 1.05].map((x, index) => (
            <mesh
              key={x}
              position={[x, 0, 0]}
              scale={[0.16, index % 2 === 0 ? 1.45 : 1.05, 0.22]}
              castShadow
            >
              <boxGeometry />
              <meshPhysicalMaterial
                color={index === 2 ? "#527FDF" : "#DCEBFF"}
                metalness={0.16}
                roughness={0.13}
                transmission={index === 2 ? 0.16 : 0.78}
                thickness={0.5}
                transparent={index !== 2}
                opacity={index === 2 ? 1 : 0.68}
                clearcoat={1}
              />
            </mesh>
          ))}
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[2.55, 0.08, 0.32]} />
            <meshStandardMaterial color="#6381CE" metalness={0.45} roughness={0.22} />
          </mesh>
        </group>
      )}

      {type === "comfort" && (
        <group rotation={upright ? [0, 0, 0] : [0.2, -0.32, 0]}>
          <GlassCubeFrame />
          <mesh position={[0, 0.56, 0.06]} castShadow>
            <sphereGeometry args={[0.52, 48, 48]} />
            <meshPhysicalMaterial
              color="#527FDF"
              metalness={0.16}
              roughness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </mesh>
        </group>
      )}

      {type === "institutions" && (
        <group rotation={upright ? [0, 0, 0] : [0.08, -0.26, 0]}>
          {[-1.08, -0.38, 0.38, 1.08].map((x, index) => (
            <mesh key={x} position={[x, -0.12, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.16, 1.85, 32]} />
              <meshPhysicalMaterial
                color={index === 1 || index === 2 ? "#DCEBFF" : "#6381CE"}
                metalness={0.3}
                roughness={0.18}
                transmission={index === 1 || index === 2 ? 0.68 : 0.08}
                thickness={0.55}
                transparent={index === 1 || index === 2}
                opacity={0.76}
                clearcoat={1}
              />
            </mesh>
          ))}
          <mesh position={[0, 0.98, 0]} castShadow>
            <boxGeometry args={[2.8, 0.24, 0.82]} />
            <meshPhysicalMaterial
              color="#192233"
              metalness={0.6}
              roughness={0.2}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, -1.12, 0]}>
            <boxGeometry args={[2.9, 0.1, 0.92]} />
            <meshStandardMaterial color="#9AB8FF" metalness={0.3} roughness={0.25} />
          </mesh>
        </group>
      )}

      {type === "failure" && (
        <group rotation={upright ? [0, 0, 0] : [0.22, -0.3, 0]}>
          <mesh
            position={[0, 0, 0]}
            rotation={upright ? [0, 0, 0] : [0.12, 0.2, 0]}
            castShadow
          >
            <boxGeometry args={[0.95, 0.95, 0.95]} />
            <meshPhysicalMaterial
              color="#6381CE"
              metalness={0.32}
              roughness={0.18}
              clearcoat={1}
            />
          </mesh>
          {[
            { position: [-0.82, 0.8, 0.12], rotation: [0.15, 0.3, -0.3] },
            { position: [0.72, 0.8, -0.18], rotation: [-0.2, 0.2, 0.4] },
            { position: [-0.96, -0.65, -0.05], rotation: [0.3, -0.2, 0.2] },
            { position: [0.9, -0.62, 0.12], rotation: [-0.1, 0.45, -0.25] },
            { position: [0.02, 1.25, -0.2], rotation: [0.35, 0.4, 0.15] },
          ].map((fragment, index) => (
            <mesh
              key={index}
              position={fragment.position as [number, number, number]}
              rotation={
                upright ? [0, 0, 0] : (fragment.rotation as [number, number, number])
              }
              castShadow
            >
              <tetrahedronGeometry args={[0.38, 0]} />
              <meshPhysicalMaterial
                color={index % 2 ? "#DCEBFF" : "#527FDF"}
                metalness={0.2}
                roughness={0.14}
                transmission={index % 2 ? 0.62 : 0.12}
                thickness={0.5}
                transparent={index % 2 !== 0}
                opacity={0.8}
                clearcoat={1}
              />
            </mesh>
          ))}
        </group>
      )}

      {type === "wealth" && (
        <group rotation={upright ? [0, 0, 0] : [0.22, -0.28, 0]}>
          <mesh rotation={upright ? [0, 0, 0] : [0.9, 0.2, 0.45]}>
            <torusGeometry args={[0.9, 0.14, 32, 100]} />
            <meshPhysicalMaterial
              color="#6381CE"
              metalness={0.24}
              roughness={0.1}
              transmission={0.32}
              thickness={0.8}
              clearcoat={1}
            />
          </mesh>
          <mesh
            position={[0.95, 0.85, 0.18]}
            rotation={upright ? [0, 0, 0] : [0.25, 0.3, 0.2]}
          >
            <octahedronGeometry args={[0.34, 0]} />
            <meshPhysicalMaterial
              color="#DCEBFF"
              metalness={0.08}
              roughness={0.12}
              transmission={0.78}
              thickness={0.7}
              transparent
              opacity={0.72}
              clearcoat={1}
            />
          </mesh>
        </group>
      )}

      {type === "technology" && (
        <group rotation={upright ? [0, 0, 0] : [0.12, -0.24, 0]}>
          {(
            [
              [-1.05, 0.72, 0.12],
              [1.05, 0.72, -0.12],
              [-1.05, -0.72, -0.12],
              [1.05, -0.72, 0.12],
              [0, 1.22, 0],
              [0, -1.22, 0],
            ] as [number, number, number][]
          ).map((position, index) => (
            <group key={index}>
              <Connector start={[0, 0, 0]} end={position} />
              <mesh
                position={position}
                rotation={upright ? [0, 0, 0] : [0.25, 0.3, 0.2]}
              >
                <boxGeometry args={[0.5, 0.5, 0.5]} />
                <meshPhysicalMaterial
                  color={index % 2 === 0 ? "#DCEBFF" : "#6381CE"}
                  metalness={0.18}
                  roughness={0.12}
                  transmission={index % 2 === 0 ? 0.76 : 0.14}
                  thickness={0.55}
                  transparent={index % 2 === 0}
                  opacity={0.78}
                  clearcoat={1}
                />
              </mesh>
            </group>
          ))}
          <mesh>
            <icosahedronGeometry args={[0.46, 2]} />
            <meshPhysicalMaterial
              color="#527FDF"
              emissive="#315EB8"
              emissiveIntensity={0.1}
              metalness={0.35}
              roughness={0.16}
              clearcoat={1}
            />
          </mesh>
        </group>
      )}

      {type === "india" && (
        <group rotation={upright ? [0, 0, 0] : [0.12, -0.32, 0]}>
          {[0.55, 0.9, 1.28, 1.7, 2.15].map((height, index) => (
            <group
              key={height}
              position={[(index - 2) * 0.56, -0.82 + height / 2, 0]}
            >
              <mesh castShadow>
                <boxGeometry args={[0.48, height, 0.5]} />
                <meshPhysicalMaterial
                  color={index % 2 === 0 ? "#6381CE" : "#DCEBFF"}
                  metalness={0.18}
                  roughness={0.14}
                  transmission={index % 2 === 0 ? 0.12 : 0.75}
                  thickness={0.6}
                  transparent={index % 2 !== 0}
                  opacity={0.78}
                  clearcoat={1}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}
        </>
      )}
    </group>
  );

  return (
    <group>
      {reduceMotion || upright ? (
        model
      ) : (
        <Float
          speed={0.7}
          rotationIntensity={keepUpright ? 0 : 0.08}
          floatIntensity={0.16}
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
  upright = false,
}: {
  type: PhilosophyObjectType;
  active: boolean;
  upright?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const dpr = useCanvasDpr();
  const [displayedType, setDisplayedType] = useState(type);
  const [transitionPhase, setTransitionPhase] = useState<
    "idle" | "exit" | "enter"
  >("idle");
  const requestedType = useRef(type);

  useEffect(() => {
    if (requestedType.current === type) return;

    requestedType.current = type;
    setTransitionPhase("exit");
  }, [type]);

  const handleTransitionComplete = () => {
    if (transitionPhase === "exit") {
      setDisplayedType(requestedType.current);
      setTransitionPhase("enter");
    } else if (transitionPhase === "enter") {
      setTransitionPhase("idle");
    }
  };

  return (
    <div className="h-full w-full">
      <motion.div
        className="h-full w-full"
        initial={false}
        animate={
          transitionPhase === "exit"
            ? { opacity: 0 }
            : { opacity: 1 }
        }
        transition={{
          duration: reduceMotion ? 0 : transitionPhase === "exit" ? 0.18 : 0.32,
          ease: transitionPhase === "exit" ? "easeIn" : "easeOut",
        }}
        onAnimationComplete={handleTransitionComplete}
      >
        <Canvas
          frameloop={reduceMotion ? "demand" : "always"}
          dpr={dpr}
          camera={{ position: [0, 0, 5.4], fov: 40 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "low-power",
          }}
        >
          <ambientLight intensity={1.35} />
          <directionalLight
            position={[4, 5, 5]}
            intensity={2.2}
            color="#DCEBFF"
            castShadow
          />
          <pointLight position={[-3, -2, 3]} intensity={3.5} color="#6381CE" />
          <pointLight position={[2, 1, -3]} intensity={2} color="#A9C9FF" />
          <ObjectModel
            type={displayedType}
            active={active}
            reduceMotion={Boolean(reduceMotion)}
            upright={upright}
          />
        </Canvas>
      </motion.div>
    </div>
  );
}
