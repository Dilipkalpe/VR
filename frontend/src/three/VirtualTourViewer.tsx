import { useRef, useEffect, useCallback } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { Room } from '../types';

interface PanoramaSphereProps {
  roomColor: string;
  roomName: string;
}

function PanoramaSphere({ roomColor, roomName }: PanoramaSphereProps) {
  return (
    <mesh>
      <sphereGeometry args={[50, 64, 64]} />
      <meshStandardMaterial color={roomColor} side={THREE.BackSide} roughness={0.8} metalness={0.1} />
      <Html center position={[0, 0, -10]} distanceFactor={15}>
        <div style={{ color: '#fff', fontSize: '14px', textShadow: '0 2px 8px rgba(0,0,0,0.5)', whiteSpace: 'nowrap' }}>
          {roomName}
        </div>
      </Html>
    </mesh>
  );
}

function Room({ color, name }: { color: string; name: string }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <mesh position={[0, 2, -4]}>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[-4, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial color={color} opacity={0.9} transparent />
      </mesh>
      <mesh position={[4, 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial color={color} opacity={0.9} transparent />
      </mesh>
      <Html position={[0, 2.5, -3.9]} center>
        <div style={{ background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '4px 12px', borderRadius: 8, fontSize: 13 }}>
          {name}
        </div>
      </Html>
    </group>
  );
}

function Hotspot({ position, label, onClick }: { position: [number, number, number]; label: string; onClick: () => void }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2) * 0.1);
  });

  return (
    <mesh ref={ref} position={position} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshStandardMaterial color="#2563eb" emissive="#2563eb" emissiveIntensity={0.5} />
      <Html distanceFactor={8} position={[0, 0.3, 0]}>
        <button
          style={{
            background: '#2563eb', color: '#fff', border: 'none', padding: '4px 10px',
            borderRadius: 6, fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap',
          }}
          onClick={(e) => { e.stopPropagation(); onClick(); }}
        >
          → {label}
        </button>
      </Html>
    </mesh>
  );
}

function FirstPersonControls({ enabled, speed = 3 }: { enabled: boolean; speed?: number }) {
  const { camera } = useThree();
  const keys = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const down = (e: KeyboardEvent) => { keys.current[e.code] = true; };
    const up = (e: KeyboardEvent) => { keys.current[e.code] = false; };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);

  useFrame((_, delta) => {
    if (!enabled) return;
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    dir.y = 0;
    dir.normalize();
    const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0));

    if (keys.current['KeyW'] || keys.current['ArrowUp']) camera.position.addScaledVector(dir, speed * delta);
    if (keys.current['KeyS'] || keys.current['ArrowDown']) camera.position.addScaledVector(dir, -speed * delta);
    if (keys.current['KeyA'] || keys.current['ArrowLeft']) camera.position.addScaledVector(right, -speed * delta);
    if (keys.current['KeyD'] || keys.current['ArrowRight']) camera.position.addScaledVector(right, speed * delta);
  });

  return null;
}

const ROOM_COLORS: Record<string, string> = {
  'living-room': '#cbd5e1',
  bedroom: '#ddd6fe',
  kitchen: '#fef3c7',
  studio: '#d1fae5',
  'main-floor': '#e0e7ff',
};

interface VirtualTourSceneProps {
  rooms: Room[];
  currentRoomId: string;
  onRoomChange: (roomId: string) => void;
  mode: 'orbit' | 'firstPerson';
  zoom: number;
}

function VirtualTourScene({ rooms, currentRoomId, onRoomChange, mode, zoom }: VirtualTourSceneProps) {
  const room = rooms.find((r) => r.id === currentRoomId) || rooms[0];
  const color = ROOM_COLORS[room?.id] || '#cbd5e1';

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} castShadow />
      <PerspectiveCamera makeDefault position={[0, 1.6, 3]} fov={60 / zoom} />
      {mode === 'orbit' ? (
        <OrbitControls enablePan enableZoom enableRotate minDistance={1} maxDistance={15} target={[0, 1.6, 0]} />
      ) : (
        <FirstPersonControls enabled={mode === 'firstPerson'} />
      )}
      <Room color={color} name={room?.name || 'Room'} />
      {room?.hotspots.map((hs: Room['hotspots'][0], i: number) => (
        <Hotspot
          key={i}
          position={[hs.position.x, hs.position.y + 1, hs.position.z]}
          label={hs.label}
          onClick={() => onRoomChange(hs.targetRoomId)}
        />
      ))}
    </>
  );
}

interface Props {
  rooms: Room[];
  currentRoomId: string;
  onRoomChange: (roomId: string) => void;
  mode: 'orbit' | 'firstPerson';
  zoom: number;
}

export default function VirtualTourViewer({ rooms, currentRoomId, onRoomChange, mode, zoom }: Props) {
  return (
    <Canvas shadows style={{ width: '100%', height: '100%' }}>
      <VirtualTourScene rooms={rooms} currentRoomId={currentRoomId} onRoomChange={onRoomChange} mode={mode} zoom={zoom} />
    </Canvas>
  );
}

export { PanoramaSphere, VirtualTourScene };
