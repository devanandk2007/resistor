import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';

const ResistorMesh = () => {
  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      {/* Main Body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial color="#d4a373" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Color Bands */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.51, 0.51, 0.15, 32]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.51, 0.51, 0.15, 32]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.51, 0.51, 0.15, 32]} />
        <meshStandardMaterial color="#ff0000" />
      </mesh>
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.51, 0.51, 0.15, 32]} />
        <meshStandardMaterial color="#ffd700" />
      </mesh>

      {/* Leads */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1, 16]} />
        <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.1} />
      </mesh>
      <mesh position={[0, -1.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1, 16]} />
        <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.1} />
      </mesh>
    </group>
  );
};

export const Resistor3D: React.FC = () => {
  return (
    <div className="w-full h-[400px] md:h-[600px]">
      <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
          <ResistorMesh />
        </Float>

        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
};
