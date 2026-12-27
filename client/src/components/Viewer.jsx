import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Bounds, Center } from '@react-three/drei';
import Model from './Model.jsx';

export default function Viewer({ url, color, wireframe }) {
  return (
    <Canvas camera={{ position: [3, 3, 3] }}>
      <color attach="background" args={[color]} />
      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <Suspense fallback={null}>
        <Bounds key={url} fit clip observe margin={1.2}>
          <Center>
            {url ? (
              <Model url={url} wireframe={wireframe} />
            ) : (
              <mesh>
                <boxGeometry />
                <meshStandardMaterial color="orange" wireframe={wireframe} />
              </mesh>
            )}
          </Center>
        </Bounds>
      </Suspense>
      <OrbitControls makeDefault />
    </Canvas>
  );
}