import { useRef, useState, useCallback } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';
import type { PlacedFurniture, FurnitureCatalogItem } from '../types';
import { useStagingStore } from '../store/stagingStore';

function FurnitureMesh({
  item,
  selected,
  onSelect,
  onDrag,
}: {
  item: PlacedFurniture;
  selected: boolean;
  onSelect: () => void;
  onDrag: (pos: { x: number; y: number; z: number }) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [dragging, setDragging] = useState(false);
  const { camera, gl } = useThree();
  const plane = useRef(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0));
  const intersection = useRef(new THREE.Vector3());

  const getSize = (category: string) => {
    const sizes: Record<string, [number, number, number]> = {
      sofa: [2.4, 0.85, 1.0], bed: [1.6, 0.5, 2.1], 'dining-table': [1.8, 0.75, 0.9],
      wardrobe: [2.0, 2.2, 0.6], lighting: [0.3, 1.5, 0.3], chair: [0.8, 0.9, 0.85],
      desk: [1.4, 0.75, 0.7], rug: [2.4, 0.02, 3.0], plant: [0.5, 1.2, 0.5], tv: [1.8, 0.5, 0.45],
    };
    return sizes[category] || [1, 1, 1];
  };

  const [w, h, d] = getSize(item.category);

  const handlePointerDown = (e: THREE.Event & { stopPropagation: () => void }) => {
    e.stopPropagation();
    onSelect();
    setDragging(true);
    (gl.domElement as HTMLElement).style.cursor = 'grabbing';
  };

  const handlePointerUp = () => {
    setDragging(false);
    (gl.domElement as HTMLElement).style.cursor = 'auto';
  };

  const handlePointerMove = (e: THREE.Event & { clientX: number; clientY: number }) => {
    if (!dragging) return;
    const mouse = new THREE.Vector2(
      (e.clientX / gl.domElement.clientWidth) * 2 - 1,
      -(e.clientY / gl.domElement.clientHeight) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, camera);
    if (raycaster.ray.intersectPlane(plane.current, intersection.current)) {
      onDrag({ x: intersection.current.x, y: h / 2, z: intersection.current.z });
    }
  };

  return (
    <mesh
      ref={meshRef}
      position={[item.position.x, item.position.y + h / 2 * item.scale.y, item.position.z]}
      rotation={[item.rotation.x, item.rotation.y, item.rotation.z]}
      scale={[item.scale.x, item.scale.y, item.scale.z]}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerMove={handlePointerMove}
      castShadow
    >
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial
        color={item.color}
        roughness={item.finish === 'gloss' ? 0.2 : 0.7}
        metalness={item.finish === 'metal' || item.finish === 'chrome' ? 0.8 : 0.1}
        emissive={selected ? '#2563eb' : '#000000'}
        emissiveIntensity={selected ? 0.15 : 0}
      />
    </mesh>
  );
}

function StagingScene() {
  const { furniture, selectedId, selectFurniture, updateFurniture } = useStagingStore();

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={0.8} castShadow />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow onClick={() => selectFurniture(null)}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      {[...Array(4)].map((_, i) => {
        const positions: [number, number, number, number][] = [[-6, 0, -6, 6], [6, 0, -6, 6], [-6, 0, 6, -6], [6, 0, 6, -6]];
        const [x1, , z1, x2] = positions[i];
        return (
          <mesh key={i} position={[(x1 + x2) / 2, 1.5, z1]}>
            <planeGeometry args={[Math.abs(x2 - x1), 3]} />
            <meshStandardMaterial color="#e2e8f0" opacity={0.6} transparent side={THREE.DoubleSide} />
          </mesh>
        );
      })}
      <Grid args={[12, 12]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={15} position={[0, 0.01, 0]} />
      {furniture.map((item) => (
        <FurnitureMesh
          key={item.id}
          item={item}
          selected={selectedId === item.id}
          onSelect={() => selectFurniture(item.id)}
          onDrag={(pos) => updateFurniture(item.id, { position: pos })}
        />
      ))}
      <OrbitControls enablePan enableZoom minDistance={3} maxDistance={15} target={[0, 1, 0]} />
    </>
  );
}

export default function StagingViewer() {
  return (
    <Canvas shadows camera={{ position: [5, 5, 5], fov: 50 }} style={{ width: '100%', height: '100%' }}>
      <StagingScene />
    </Canvas>
  );
}
