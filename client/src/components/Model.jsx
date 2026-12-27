import { useEffect } from 'react';
import { useGLTF } from '@react-three/drei';

export default function Model({ url, wireframe }) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) [child.material].flat().forEach((m) => (m.wireframe = wireframe));
    });
  }, [scene, wireframe]);

  return <primitive object={scene} />;
}