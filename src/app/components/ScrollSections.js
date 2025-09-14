"use client";
import { useEffect, useRef } from "react";
import { sections } from "../data/sections";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollSections({ onSectionChange }) {
  const refs = useRef([]);

  useEffect(() => {
    refs.current.forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onEnter: () => onSectionChange(i),
        onEnterBack: () => onSectionChange(i),
      });
    });
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, [onSectionChange]);

  return (
    <div className="relative z-10 pointer-events-none">
      {sections.map((sec, i) => (
        <section
          key={i}
          ref={el => (refs.current[i] = el)}
          className="min-h-screen flex flex-col justify-center items-center"
          style={{
            position: "relative",
            pointerEvents: "auto",
            color: "#fff",
            textShadow: "0 2px 8px #000",
          }}
        >
          <h1 className="text-4xl font-bold">{sec.title}</h1>
          <p className="mt-4 text-lg">{sec.description}</p>
        </section>
      ))}
    </div>
  );
}