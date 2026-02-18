"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function TestAnimation() {
  const box = useRef(null);

  useGSAP(() => {
    console.log("GSAP RUNNING");

    gsap.to(box.current, {
      x: 300,
      duration: 2,
      repeat: -1,
      yoyo: true,
    });
  });

  return (
    <div
      ref={box}
      style={{
        width: "120px",
        height: "120px",
        background: "blue",
        marginTop: "100px",
      }}
    />
  );
}
