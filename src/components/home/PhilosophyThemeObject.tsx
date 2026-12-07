"use client";

import { useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { PhilosophyObjectType } from "@/data/philosophy.data";

type Point3 = [number, number, number];
type Wall = {
  position: [number, number, number];
  size: [number, number];
};

const mazeWalls: Wall[] = [
  { position: [-0.88, 0, 0], size: [0.1, 1.8] },
  { position: [0.88, -0.35, 0], size: [0.1, 1.1] },
  { position: [-0.38, -0.88, 0], size: [1, 0.1] },
  { position: [0.43, 0.88, 0], size: [0.9, 0.1] },
  { position: [-0.32, -0.36, 0], size: [0.1, 0.8] },
  { position: [0.26, 0.02, 0], size: [0.85, 0.1] },
  { position: [0.57, 0.44, 0], size: [0.1, 0.72] },
  { position: [-0.25, 0.5, 0], size: [0.75, 0.1] },
  { position: [-0.68, 0.18, 0], size: [0.1, 0.5] },
];

const mazePath: Point3[] = [
  [-0.72, -0.72, 0.13],
  [-0.72, 0.18, 0.13],
  [-0.25, 0.18, 0.13],
  [-0.25, 0.68, 0.13],
  [0.65, 0.68, 0.13],
  [0.65, -0.55, 0.13],
  [0.2, -0.55, 0.13],
  [0.2, -0.18, 0.13],
  [-0.72, -0.18, 0.13],
  [-0.72, -0.72, 0.13],
];

const branchPath: Point3[] = [
  [0, -0.78, 0.14],
  [0, -0.02, 0.14],
  [-0.72, 0.66, 0.14],
  [-0.72, 0.78, 0.14],
  [0, -0.02, 0.14],
  [0.72, 0.66, 0.14],
  [0.72, 0.78, 0.14],
  [0, -0.02, 0.14],
  [0, -0.78, 0.14],
];

const shieldShape = new THREE.Shape();
shieldShape.moveTo(-0.56, 0.72);
shieldShape.lineTo(0.56, 0.72);
shieldShape.lineTo(0.48, -0.02);
shieldShape.lineTo(0, -0.72);
shieldShape.lineTo(-0.48, -0.02);
shieldShape.closePath();

const gridTiles = Array.from({ length: 25 }, (_, index) => ({
  x: ((index % 5) - 2) * 0.32,
  y: (Math.floor(index / 5) - 2) * 0.32,
}));

const buildingModules = [
  { position: [-0.57, -0.42, 0], size: [0.62, 0.5, 0.34] },
  { position: [0.08, -0.42, 0], size: [0.62, 0.5, 0.34] },
  { position: [0.73, -0.42, 0], size: [0.42, 0.5, 0.34] },
  { position: [-0.57, 0.13, 0], size: [0.62, 0.5, 0.34] },
  { position: [0.08, 0.13, 0], size: [0.62, 0.5, 0.34] },
  { position: [0.73, 0.13, 0], size: [0.42, 0.5, 0.34] },
  { position: [-0.24, 0.68, 0], size: [0.62, 0.5, 0.34] },
  { position: [0.41, 0.68, 0], size: [0.62, 0.5, 0.34] },
];

function Connector({
  start,
  end,
  radius = 0.018,
  color = "#9AB8FF",
}: {
  start: Point3;
  end: Point3;
  radius?: number;
  color?: string;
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
      <cylinderGeometry args={[radius, radius, direction.length(), 12]} />
      <meshStandardMaterial color={color} metalness={0.45} roughness={0.22} />
    </mesh>
  );
}

function animateAlongPath(
  mesh: THREE.Mesh | null,
  path: Point3[],
  time: number,
  speed: number,
) {
  if (!mesh || path.length < 2) return;

  const progress = (time * speed) % 1;
  const scaledProgress = progress * (path.length - 1);
  const segment = Math.min(
    path.length - 2,
    Math.floor(scaledProgress),
  );
  const amount = scaledProgress - segment;
  const start = path[segment];
  const end = path[segment + 1];

  mesh.position.set(
    THREE.MathUtils.lerp(start[0], end[0], amount),
    THREE.MathUtils.lerp(start[1], end[1], amount),
    THREE.MathUtils.lerp(start[2], end[2], amount),
  );
}

export default function PhilosophyThemeObject({
  type,
  active,
  reduceMotion,
}: {
  type: PhilosophyObjectType;
  active: boolean;
  reduceMotion: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  const animatedGroup = useRef<THREE.Group>(null);
  const secondaryGroup = useRef<THREE.Group>(null);
  const movingAccent = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);
  const rootBaseY = useRef(0);
  const animatedBaseY = useRef(0);

  useLayoutEffect(() => {
    if (root.current) rootBaseY.current = root.current.position.y;
    if (animatedGroup.current) {
      animatedBaseY.current = animatedGroup.current.position.y;
    }
    if (secondaryGroup.current) {
      secondaryGroup.current.userData.baseScale =
        secondaryGroup.current.scale.x;
    }
  }, [type]);

  useFrame((_, delta) => {
    if (!active || reduceMotion) return;

    elapsed.current += delta;
    const time = elapsed.current;

    if (root.current) {
      root.current.position.y = rootBaseY.current + Math.sin(time * 0.7) * 0.02;
      root.current.rotation.y = Math.sin(time * 0.32) * 0.045;
    }

    switch (type) {
      case "competence":
        if (animatedGroup.current) animatedGroup.current.rotation.y += delta * 0.12;
        if (secondaryGroup.current) {
          secondaryGroup.current.rotation.x += delta * 0.09;
        }
        break;
      case "building":
      case "institutions":
      case "india":
        if (animatedGroup.current) {
          animatedGroup.current.position.y =
            animatedBaseY.current + Math.sin(time * 0.75) * 0.045;
        }
        break;
      case "competition":
        animateAlongPath(movingAccent.current, mazePath, time, 0.045);
        break;
      case "standards":
        if (movingAccent.current) {
          movingAccent.current.position.x = Math.sin(time * 0.45) * 0.72;
        }
        break;
      case "comfort":
        animateAlongPath(movingAccent.current, branchPath, time, 0.035);
        break;
      case "failure":
        if (animatedGroup.current) {
          animatedGroup.current.rotation.z = Math.sin(time * 0.32) * 0.02;
        }
        break;
      case "wealth":
        if (animatedGroup.current) {
          animatedGroup.current.rotation.y = Math.sin(time * 0.34) * 0.05;
        }
        if (secondaryGroup.current) {
          secondaryGroup.current.rotation.y += delta * 0.08;
        }
        break;
      case "technology":
        if (animatedGroup.current) animatedGroup.current.rotation.z += delta * 0.075;
        if (secondaryGroup.current) {
          const baseScale = secondaryGroup.current.userData.baseScale ?? 1;
          secondaryGroup.current.scale.setScalar(
            baseScale * (1 + Math.sin(time * 1.2) * 0.025),
          );
        }
        break;
    }
  });

  return (
    <group ref={root}>
      {type === "competence" && (
        <group>
          <group ref={animatedGroup} rotation={[0.12, 0.2, -0.08]}>
            <mesh>
              <torusGeometry args={[0.86, 0.055, 24, 96]} />
              <meshPhysicalMaterial
                color="#DCE2E9"
                metalness={0.76}
                roughness={0.2}
                clearcoat={1}
              />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.022, 0.022, 1.86, 20]} />
              <meshPhysicalMaterial
                color="#DCE2E9"
                metalness={0.78}
                roughness={0.18}
                clearcoat={1}
              />
            </mesh>
            {[-0.94, 0.94].map((y) => (
              <mesh key={y} position={[0, y, 0]}>
                <sphereGeometry args={[0.075, 24, 24]} />
                <meshPhysicalMaterial
                  color="#DCE2E9"
                  metalness={0.76}
                  roughness={0.18}
                  clearcoat={1}
                />
              </mesh>
            ))}
          </group>
          <group ref={secondaryGroup} rotation={[1.15, 0.25, 0.12]}>
            <mesh>
              <torusGeometry args={[0.68, 0.075, 24, 96]} />
              <meshPhysicalMaterial
                color="#527FDF"
                metalness={0.58}
                roughness={0.16}
                clearcoat={1}
              />
            </mesh>
          </group>
          <mesh>
            <sphereGeometry args={[0.16, 32, 32]} />
            <meshPhysicalMaterial
              color="#DCE2E9"
              metalness={0.78}
              roughness={0.14}
              clearcoat={1}
            />
          </mesh>
        </group>
      )}

      {type === "building" && (
        <group>
          <group position={[0, -0.68, -0.34]} rotation={[-0.32, 0, 0]}>
            {gridTiles.map((tile, index) => (
              <mesh
                key={index}
                position={[tile.x, 0, tile.y]}
                scale={[0.29, 0.12, 0.29]}
                castShadow
                receiveShadow
              >
                <boxGeometry />
                <meshPhysicalMaterial
                  color={index % 5 === 0 ? "#A9B6CF" : "#E4E8EF"}
                  metalness={0.38}
                  roughness={0.24}
                  clearcoat={1}
                />
              </mesh>
            ))}
          </group>
          <group ref={animatedGroup} position={[0.16, 0.02, 0.12]}>
            <mesh position={[0.12, 0.12, 0]} castShadow>
              <boxGeometry args={[0.68, 1.42, 0.72]} />
              <meshPhysicalMaterial
                color="#527FDF"
                metalness={0.38}
                roughness={0.2}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[-0.6, 0.08, -0.18]} castShadow>
              <boxGeometry args={[0.09, 1.88, 0.1]} />
              <meshPhysicalMaterial
                color="#E4EAF2"
                metalness={0.3}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0.84, 0.08, -0.18]} castShadow>
              <boxGeometry args={[0.09, 1.88, 0.1]} />
              <meshPhysicalMaterial
                color="#E4EAF2"
                metalness={0.3}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0.12, 1.02, -0.18]}>
              <boxGeometry args={[1.54, 0.09, 0.1]} />
              <meshPhysicalMaterial
                color="#E4EAF2"
                metalness={0.3}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0.12, -0.18, 0.42]}>
              <boxGeometry args={[1.46, 0.1, 0.42]} />
              <meshPhysicalMaterial
                color="#DCEBFF"
                metalness={0.14}
                roughness={0.15}
                transmission={0.55}
                thickness={0.36}
                transparent
                opacity={0.76}
                clearcoat={1}
              />
            </mesh>
            {Array.from({ length: 7 }, (_, index) => (
              <mesh
                key={index}
                position={[-0.68 + index * 0.17, -0.52 + index * 0.105, 0.58]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[0.21, 0.09, 0.38]} />
                <meshPhysicalMaterial
                  color={index === 6 ? "#6381CE" : "#DCE2E9"}
                  metalness={0.38}
                  roughness={0.18}
                  clearcoat={1}
                />
              </mesh>
            ))}
          </group>
        </group>
      )}

      {type === "competition" && (
        <group>
          <mesh position={[0, 0, -0.09]}>
            <boxGeometry args={[1.92, 1.92, 0.08]} />
            <meshPhysicalMaterial
              color="#DCEBFF"
              metalness={0.18}
              roughness={0.28}
              transparent
              opacity={0.26}
            />
          </mesh>
          {mazeWalls.map((wall, index) => (
            <mesh key={index} position={wall.position}>
              <boxGeometry args={[wall.size[0], wall.size[1], 0.12]} />
              <meshPhysicalMaterial
                color={index % 3 === 0 ? "#6381CE" : "#DCEBFF"}
                metalness={0.42}
                roughness={0.2}
                clearcoat={1}
              />
            </mesh>
          ))}
          <mesh ref={movingAccent} position={mazePath[0]}>
            <sphereGeometry args={[0.075, 24, 24]} />
            <meshPhysicalMaterial
              color="#527FDF"
              emissive="#315EB8"
              emissiveIntensity={0.18}
              metalness={0.38}
              roughness={0.16}
              clearcoat={1}
            />
          </mesh>
        </group>
      )}

      {type === "standards" && (
        <group>
          {[-0.92, -0.46, 0, 0.46, 0.92].map((x, index) => (
            <mesh
              key={x}
              position={[x, -0.02, 0]}
              scale={[0.15, index === 2 ? 1.58 : index % 2 === 0 ? 1.28 : 1.05, 0.2]}
              castShadow
            >
              <boxGeometry />
              <meshPhysicalMaterial
                color={index === 2 ? "#527FDF" : "#DCEBFF"}
                metalness={0.24}
                roughness={0.16}
                transmission={index === 2 ? 0.08 : 0.48}
                thickness={0.4}
                transparent={index !== 2}
                opacity={index === 2 ? 1 : 0.86}
                clearcoat={1}
              />
            </mesh>
          ))}
          <mesh position={[0, -0.78, 0]}>
            <boxGeometry args={[2.3, 0.1, 0.4]} />
            <meshStandardMaterial color="#6381CE" metalness={0.4} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.93, -0.02]}>
            <boxGeometry args={[2.2, 0.045, 0.12]} />
            <meshStandardMaterial color="#A9C9FF" metalness={0.5} roughness={0.18} />
          </mesh>
          <mesh ref={movingAccent} position={[-0.72, 1, 0.1]}>
            <sphereGeometry args={[0.06, 20, 20]} />
            <meshStandardMaterial
              color="#527FDF"
              emissive="#527FDF"
              emissiveIntensity={0.22}
            />
          </mesh>
        </group>
      )}

      {type === "comfort" && (
        <group>
          <Connector start={[0, -0.8, 0]} end={[0, -0.02, 0]} />
          <Connector start={[0, -0.02, 0]} end={[-0.76, 0.7, 0]} />
          <Connector start={[0, -0.02, 0]} end={[0.76, 0.7, 0]} />
          <Connector start={[-0.76, 0.7, 0]} end={[-0.76, 0.88, 0]} radius={0.022} />
          <Connector start={[0.76, 0.7, 0]} end={[0.76, 0.88, 0]} radius={0.022} />
          {[
            [0, -0.8, 0],
            [0, -0.02, 0],
            [-0.76, 0.7, 0],
            [0.76, 0.7, 0],
          ].map((position, index) => (
            <mesh
              key={index}
              position={position as Point3}
              castShadow
            >
              <sphereGeometry args={[index === 1 ? 0.11 : 0.08, 24, 24]} />
              <meshPhysicalMaterial
                color={index === 1 ? "#527FDF" : "#DCEBFF"}
                metalness={0.46}
                roughness={0.18}
                clearcoat={1}
              />
            </mesh>
          ))}
          <mesh ref={movingAccent} position={branchPath[0]}>
            <sphereGeometry args={[0.055, 20, 20]} />
            <meshStandardMaterial
              color="#A9C9FF"
              emissive="#6381CE"
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>
      )}

      {type === "institutions" && (
        <group ref={animatedGroup}>
          {buildingModules.map((module, index) => (
            <mesh
              key={index}
              position={module.position as Point3}
              castShadow
              receiveShadow
            >
              <boxGeometry args={module.size as [number, number, number]} />
              <meshPhysicalMaterial
                color={index % 3 === 0 ? "#527FDF" : "#DCEBFF"}
                metalness={0.3}
                roughness={0.18}
                transmission={index % 3 === 0 ? 0.06 : 0.3}
                thickness={0.4}
                transparent={index % 3 !== 0}
                opacity={0.9}
                clearcoat={1}
              />
            </mesh>
          ))}
          <mesh position={[0, -0.76, 0]}>
            <boxGeometry args={[2.05, 0.12, 0.54]} />
            <meshStandardMaterial color="#9AB8FF" metalness={0.38} roughness={0.22} />
          </mesh>
        </group>
      )}

      {type === "failure" && (
        <group ref={animatedGroup}>
          <mesh position={[0, -0.74, 0]}>
            <boxGeometry args={[2.8, 0.12, 0.58]} />
            <meshPhysicalMaterial
              color="#7188C6"
              metalness={0.3}
              roughness={0.22}
              clearcoat={1}
            />
          </mesh>
          {[-1.02, -0.51, 0, 0.51, 1.02].map((x, index) => {
            const tilt = [0, -0.06, -0.14, -0.28, -0.72][index];
            const width = 0.27;
            const height = 1.2;

            return (
            <mesh
              key={x}
              position={[
                x,
                -0.67 +
                  (height / 2) * Math.cos(tilt) +
                  (width / 2) * Math.abs(Math.sin(tilt)),
                0.03,
              ]}
              rotation={[0, 0, tilt]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[width, height, 0.46]} />
              <meshPhysicalMaterial
                color={index === 4 ? "#527FDF" : "#DCE2E9"}
                metalness={index === 4 ? 0.42 : 0.56}
                roughness={0.2}
                clearcoat={1}
              />
            </mesh>
            );
          })}
        </group>
      )}

      {type === "wealth" && (
        <group>
          <group ref={animatedGroup}>
            <mesh position={[0, 0, -0.12]} castShadow>
              <extrudeGeometry
                args={[
                  shieldShape,
                  {
                    depth: 0.14,
                    bevelEnabled: true,
                    bevelThickness: 0.055,
                    bevelSize: 0.045,
                    bevelSegments: 3,
                  },
                ]}
              />
              <meshPhysicalMaterial
                color="#DCE2E9"
                metalness={0.72}
                roughness={0.2}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0, 0.01, 0.05]} scale={[0.86, 0.88, 1]}>
              <extrudeGeometry
                args={[
                  shieldShape,
                  {
                    depth: 0.12,
                    bevelEnabled: true,
                    bevelThickness: 0.035,
                    bevelSize: 0.03,
                    bevelSegments: 2,
                  },
                ]}
              />
              <meshPhysicalMaterial
                color="#355EB8"
                metalness={0.48}
                roughness={0.18}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0, 0.02, 0.2]} scale={[0.71, 0.74, 1]}>
              <extrudeGeometry
                args={[
                  shieldShape,
                  {
                    depth: 0.08,
                    bevelEnabled: true,
                    bevelThickness: 0.025,
                    bevelSize: 0.02,
                    bevelSegments: 2,
                  },
                ]}
              />
              <meshPhysicalMaterial
                color="#EFF4FB"
                metalness={0.16}
                roughness={0.14}
                transmission={0.35}
                thickness={0.38}
                transparent
                opacity={0.88}
                clearcoat={1}
              />
            </mesh>
            {[0.2, -0.04, -0.28].map((y, index) => (
              <mesh
                key={y}
                position={[0, y, 0.34]}
                scale={[1 - index * 0.12, 1, 1]}
                castShadow
              >
                <boxGeometry args={[0.94, 0.12, 0.4]} />
                <meshPhysicalMaterial
                  color={index === 0 ? "#FFFFFF" : "#C7D5E9"}
                  metalness={0.3}
                  roughness={0.16}
                  clearcoat={1}
                />
              </mesh>
            ))}
            <mesh position={[0, 0.36, 0.43]}>
              <sphereGeometry args={[0.095, 24, 24]} />
              <meshPhysicalMaterial
                color="#79A8FF"
                emissive="#3A73D9"
                emissiveIntensity={0.45}
                metalness={0.3}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0, 0.22, 0.43]}>
              <boxGeometry args={[0.075, 0.19, 0.07]} />
              <meshPhysicalMaterial
                color="#79A8FF"
                emissive="#3A73D9"
                emissiveIntensity={0.28}
                metalness={0.3}
                roughness={0.12}
              />
            </mesh>
          </group>
          <group ref={secondaryGroup} position={[0, 0, 0.16]}>
            <mesh rotation={[1.18, 0.16, 0.42]}>
              <torusGeometry args={[1.02, 0.04, 20, 112]} />
              <meshPhysicalMaterial
                color="#527FDF"
                metalness={0.58}
                roughness={0.14}
                clearcoat={1}
              />
            </mesh>
            <mesh rotation={[0.9, -0.2, -0.28]}>
              <torusGeometry args={[1.1, 0.022, 16, 112]} />
              <meshPhysicalMaterial
                color="#DCE2E9"
                metalness={0.76}
                roughness={0.16}
                clearcoat={1}
              />
            </mesh>
          </group>
        </group>
      )}

      {type === "technology" && (
        <group>
          <group ref={animatedGroup}>
            <mesh>
              <torusGeometry args={[0.84, 0.055, 20, 96]} />
              <meshPhysicalMaterial
                color="#6381CE"
                metalness={0.54}
                roughness={0.16}
                clearcoat={1}
              />
            </mesh>
            {Array.from({ length: 8 }, (_, index) => {
              const angle = (index / 8) * Math.PI * 2;
              const position: Point3 = [
                Math.cos(angle) * 0.84,
                Math.sin(angle) * 0.84,
                0,
              ];

              return (
                <group key={index}>
                  <Connector
                    start={[0, 0, 0]}
                    end={position}
                    radius={0.012}
                  />
                  <mesh position={position}>
                    <sphereGeometry args={[0.07, 20, 20]} />
                    <meshPhysicalMaterial
                      color="#DCEBFF"
                      metalness={0.4}
                      roughness={0.15}
                      clearcoat={1}
                    />
                  </mesh>
                </group>
              );
            })}
          </group>
          <group ref={secondaryGroup}>
            <mesh>
              <boxGeometry args={[0.52, 0.52, 0.52]} />
              <meshPhysicalMaterial
                color="#527FDF"
                emissive="#315EB8"
                emissiveIntensity={0.12}
                metalness={0.46}
                roughness={0.16}
                clearcoat={1}
              />
            </mesh>
          </group>
        </group>
      )}

      {type === "india" && (
        <group ref={animatedGroup}>
          <mesh position={[0, -0.78, 0]}>
            <boxGeometry args={[2.25, 0.12, 0.72]} />
            <meshStandardMaterial color="#9AB8FF" metalness={0.38} roughness={0.2} />
          </mesh>
          {[0.42, 0.68, 0.94, 1.2, 1.44].map((height, index) => (
            <mesh
              key={height}
              position={[(index - 2) * 0.44, -0.72 + height / 2, 0]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.39, height, 0.56]} />
              <meshPhysicalMaterial
                color={index === 4 ? "#3E60AD" : "#B8C0CC"}
                metalness={index === 4 ? 0.42 : 0.3}
                roughness={0.24}
                clearcoat={1}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}
