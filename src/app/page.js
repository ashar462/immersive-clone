"use client";
import { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { sections } from "./data/sections";
import Scene from "./components/Scene";
import ScrollSections from "./components/ScrollSections";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState(0);

  return (
    <div>
      <Canvas
        camera={{ position: sections[0].camera.position, fov: 50 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
        }}
        shadows
        onCreated={({ scene }) => {
          scene.background = new THREE.Color(sections[0].bgColor);
          scene.fog = new THREE.Fog(
            sections[0].fog.color,
            sections[0].fog.near,
            sections[0].fog.far
          );
        }}
      >
        <Scene sectionIndex={activeSection} />
      </Canvas>
      <div
        style={{
          position: "relative",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        <ScrollSections onSectionChange={setActiveSection} />
      </div>
    </div>
  );
}