"use client";
import { useRef, useEffect } from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CliffLayer1() {
  const meshRef = useRef();
  const [colorMap, dispMap] = useLoader(THREE.TextureLoader, [
    "/textures/cliff_side_diff_2k.jpg",
    "/textures/cliff_side_disp_2k.png",
  ]);

  useEffect(() => {
    gsap.to(meshRef.current.position, {
      z: -15,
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
      <planeGeometry args={[30, 30, 256, 256]} />
      <meshStandardMaterial
        map={colorMap}
        displacementMap={dispMap}
        displacementScale={3}
      />
    </mesh>
  );
}
