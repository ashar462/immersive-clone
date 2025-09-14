"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function MouseParallax() {
  const layer1Ref = useRef();
  const layer2Ref = useRef();

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX: mouseX, clientY: mouseY } = e;
      const xPercent = (mouseX / window.innerWidth) * 2 - 1;
      const yPercent = (mouseY / window.innerHeight) * 2 - 1;

      gsap.to(layer1Ref.current, {
        x: xPercent * 50,
        y: yPercent * 50,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.to(layer2Ref.current, {
        x: xPercent * 30,
        y: yPercent * 30,
        duration: 0.8,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <div
        ref={layer1Ref}
        className="absolute top-0 left-0 w-full h-full bg-blue-500 opacity-50"
      ></div>
      <div
        ref={layer2Ref}
        className="absolute top-0 left-0 w-full h-full bg-green-500 opacity-30"
      ></div>
    </>
  );
}
