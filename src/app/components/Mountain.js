import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

export default function Mountain({ color = "#888", ...props }) {
  const mesh = useRef();

  // Optional: Use your own textures
  // const colorMap = useTexture("/textures/mountain.jpg");
  // const dispMap = useTexture("/textures/displacement.png");

  useFrame(({ clock }) => {
    mesh.current.position.y = Math.sin(clock.getElapsedTime() * 0.2) * 0.1;
  });

  return (
    <mesh ref={mesh} {...props} receiveShadow castShadow>
      <planeGeometry args={[10, 5, 128, 128]} />
      <meshStandardMaterial
        color={color}
        // map={colorMap}
        // displacementMap={dispMap}
        // displacementScale={0.5}
        roughness={0.8}
        metalness={0.2}
      />
    </mesh>
  );
}