

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function AnimationBasics() {
  const box = useRef(null);

  useGSAP(() => {
    gsap.to(box.current, {
      duration: 200,
      repeat: -1,
      rotation: 360,
    });
  });

  return (
    <div
      ref={box}
      className="box_design"
      style={{
        width: "100px",
        height: "100px",
        background: "red",
        margin: "auto",
      }}
    />
  );
}
