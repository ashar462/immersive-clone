// ScrollLayer.js
"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollLayer({ text, bgColor }) {
  const layerRef = useRef();

  useEffect(() => {
    gsap.fromTo(layerRef.current, { opacity: 0 }, {
      opacity: 1,
      scrollTrigger: {
        trigger: layerRef.current,
        start: "top 80%",
        end: "top 50%",
        scrub: true,
      },
    });
  }, []);

  return (
    <section ref={layerRef} className={`h-screen flex items-center justify-center ${bgColor}`}>
      <h2 className="text-4xl text-white font-semibold">{text}</h2>
    </section>
  );
}
