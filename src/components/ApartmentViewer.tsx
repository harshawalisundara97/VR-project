import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

type RoomKey = 'living' | 'bed' | 'kitchen'

type RoomDefinition = {
  name: string
  wallColor: string
  floorColor: string
  accentColor: string
  hotspots: { label: string; to: RoomKey; position: [number, number, number] }[]
}

const ROOMS: Record<RoomKey, RoomDefinition> = {
  living: {
    name: 'Living Room',
    wallColor: '#e8e3dd',
    floorColor: '#c8b39a',
    accentColor: '#a27b5c',
    hotspots: [
      { label: 'Bedroom', to: 'bed', position: [2.4, 0.3, -1.2] },
      { label: 'Kitchen', to: 'kitchen', position: [-2.4, 0.3, -1.2] },
    ],
  },
  bed: {
    name: 'Bedroom',
    wallColor: '#e7edf2',
    floorColor: '#b7c3cf',
    accentColor: '#6f8aa6',
    hotspots: [{ label: 'Living', to: 'living', position: [2.2, 0.3, 1.4] }],
  },
  kitchen: {
    name: 'Kitchen',
    wallColor: '#f1eee9',
    floorColor: '#d3c7b2',
    accentColor: '#8f7e66',
    hotspots: [{ label: 'Living', to: 'living', position: [-2.2, 0.3, 1.4] }],
  },
}

function CameraRig() {
  const { camera } = useThree()
  const keys = useRef({
    w: false,
    a: false,
    s: false,
    d: false,
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
  })

  useEffect(() => {
    const handleKey = (event: KeyboardEvent, pressed: boolean) => {
      if (event.key in keys.current) {
        keys.current[event.key as keyof typeof keys.current] = pressed
      }
    }

    const onKeyDown = (event: KeyboardEvent) => handleKey(event, true)
    const onKeyUp = (event: KeyboardEvent) => handleKey(event, false)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  useFrame((_, delta) => {
    const forward = new THREE.Vector3()
    camera.getWorldDirection(forward)
    forward.y = 0
    forward.normalize()
    const right = new THREE.Vector3().crossVectors(forward, camera.up).normalize()

    const velocity = new THREE.Vector3()
    const keysState = keys.current
    if (keysState.w || keysState.ArrowUp) velocity.add(forward)
    if (keysState.s || keysState.ArrowDown) velocity.addScaledVector(forward, -1)
    if (keysState.a || keysState.ArrowLeft) velocity.addScaledVector(right, -1)
    if (keysState.d || keysState.ArrowRight) velocity.add(right)

    if (velocity.lengthSq() > 0) {
      velocity.normalize().multiplyScalar(2.0 * delta)
      camera.position.add(velocity)
    }
  })

  return null
}

function Room({
  definition,
  onNavigate,
}: {
  definition: RoomDefinition
  onNavigate: (room: RoomKey) => void
}) {
  const furniture = useMemo(
    () => [
      { position: [0, 0.25, 0] as [number, number, number], size: [1.4, 0.5, 0.7] as [number, number, number] },
      { position: [-1.2, 0.35, 1] as [number, number, number], size: [0.6, 0.7, 0.6] as [number, number, number] },
      { position: [1.2, 0.2, 1.1] as [number, number, number], size: [0.9, 0.4, 0.5] as [number, number, number] },
    ],
    [],
  )

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 6]} />
        <meshStandardMaterial color={definition.floorColor} />
      </mesh>
      <mesh position={[0, 1.2, -3]}>
        <boxGeometry args={[8, 2.4, 0.2]} />
        <meshStandardMaterial color={definition.wallColor} />
      </mesh>
      <mesh position={[-4, 1.2, 0]}>
        <boxGeometry args={[0.2, 2.4, 6]} />
        <meshStandardMaterial color={definition.wallColor} />
      </mesh>
      <mesh position={[4, 1.2, 0]}>
        <boxGeometry args={[0.2, 2.4, 6]} />
        <meshStandardMaterial color={definition.wallColor} />
      </mesh>
      {furniture.map((item, index) => (
        <mesh key={index} position={item.position}>
          <boxGeometry args={item.size} />
          <meshStandardMaterial color={definition.accentColor} />
        </mesh>
      ))}
      {definition.hotspots.map((hotspot) => (
        <mesh
          key={hotspot.to}
          position={hotspot.position}
          onPointerDown={() => onNavigate(hotspot.to)}
        >
          <sphereGeometry args={[0.18, 20, 20]} />
          <meshStandardMaterial color="#4f8bff" emissive="#234aa3" />
        </mesh>
      ))}
    </group>
  )
}

export default function ApartmentViewer() {
  const [currentRoom, setCurrentRoom] = useState<RoomKey>('living')
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsReady(true), 300)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="viewer">
      {!isReady && <div className="viewer__loading">Loading 3D tour...</div>}
      <div className="viewer__label">{ROOMS[currentRoom].name}</div>
      <Canvas camera={{ position: [0, 1.6, 4], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[6, 8, 4]} intensity={0.8} />
        <Room definition={ROOMS[currentRoom]} onNavigate={setCurrentRoom} />
        <CameraRig />
        <OrbitControls enablePan enableZoom enableRotate />
      </Canvas>
      <div className="viewer__hint">
        Click blue markers to switch rooms. Use WASD or drag to look around.
      </div>
    </div>
  )
}
