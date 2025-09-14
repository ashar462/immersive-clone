"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CliffLayer2() {
  const meshRef = useRef();

  useEffect(() => {
    gsap.to(meshRef.current.position, {
      z: -25,
      scrollTrigger: {
        trigger: "#scroll-container",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  return (
    <mesh ref={meshRef} position={[0, 3, 0]}>
      <planeGeometry args={[35, 35]} />
      <meshStandardMaterial color="gray" transparent opacity={0.2} />
    </mesh>
  );
}
