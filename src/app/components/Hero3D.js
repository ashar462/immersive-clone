// Hero3D.js
"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero3D() {
  const titleRef = useRef();

  useEffect(() => {
    gsap.fromTo(titleRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.5 });
  }, []);

  return (
    <section className="relative w-full h-screen bg-gray-800">
      <h1 ref={titleRef} className="absolute top-1/3 w-full text-center text-white text-5xl font-bold">
        Montfort Group
      </h1>
      <Canvas className="w-full h-full">
        {/* A texture-mapped plane or shader background */}
        <ambientLight intensity={0.8} />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </section>
  );
}
