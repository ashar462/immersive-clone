"use client";
import { useRef, useEffect } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function CliffPlane() {
  const meshRef = useRef();

  const [colorMap, dispMap] = useLoader(THREE.TextureLoader, [
    "/textures/cliff_side_diff_2k.jpg",
    "/textures/cliff_side_disp_2k.png",
  ]);

  useEffect(() => {
    gsap.to(meshRef.current.position, {
      z: -10,
      scrollTrigger: {
        trigger: "#scroll-container",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[20, 20, 256, 256]} />
      <meshStandardMaterial
        map={colorMap}
        displacementMap={dispMap}
        displacementScale={2}
      />
    </mesh>
  );
}

export default function CliffScene() {
  return (
    <div id="scroll-container" className="h-[300vh] relative">
      <Canvas camera={{ position: [0, 5, 10], fov: 60 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} />
        <CliffPlane />
      </Canvas>

      <h1 className="absolute top-1/4 w-full text-center text-white text-6xl font-bold">
        Majestic Cliffs ⛰️
      </h1>
    </div>
  );
}
