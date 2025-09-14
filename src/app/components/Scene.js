import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import Mountain from "./Mountain";
import { sections } from "../data/sections";

export default function Scene({ sectionIndex }) {
  const { camera, scene } = useThree();
  const prevSection = useRef(sectionIndex);

  useEffect(() => {
    const sec = sections[sectionIndex];

    // Animate camera position
    gsap.to(camera.position, {
      x: sec.camera.position[0],
      y: sec.camera.position[1],
      z: sec.camera.position[2],
      duration: 1.2,
      ease: "power2.inOut",
      onUpdate: () => {
        camera.lookAt(...sec.camera.lookAt);
      },
    });

    // Animate fog
    if (scene.fog) {
      gsap.to(scene.fog, {
        near: sec.fog.near,
        far: sec.fog.far,
        duration: 1.2,
      });
      gsap.to(scene.fog.color, {
        r: new THREE.Color(sec.fog.color).r,
        g: new THREE.Color(sec.fog.color).g,
        b: new THREE.Color(sec.fog.color).b,
        duration: 1.2,
      });
    }

    // Animate background color
    gsap.to(scene.background, {
      r: new THREE.Color(sec.bgColor).r,
      g: new THREE.Color(sec.bgColor).g,
      b: new THREE.Color(sec.bgColor).b,
      duration: 1.2,
    });

    prevSection.current = sectionIndex;
  }, [sectionIndex, camera, scene]);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow />
      {/* Mountain */}
      <Mountain position={[0, -1, 0]} rotation={[-Math.PI / 2.5, 0, 0]} />
      {/* Clouds, aur layers bhi bana sakte ho */}
    </>
  );
}