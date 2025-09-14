"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContentSection({ text, top }) {
  const textRef = useRef();

  useEffect(() => {
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: textRef.current,
          start: `top ${top - 10}%`,
          end: `top ${top}%`,
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <h1
      ref={textRef}
      className="absolute w-full text-center text-white text-6xl font-bold"
      style={{ top: `${top}vh` }}
    >
      {text}
    </h1>
  );
}
