"use client";
import { url } from "inspector";
import { motion } from "motion/react";
// import { URL } from "next/dist/compiled/@edge-runtime/primitives/url";
import { useEffect, useRef } from "react";

const WhiteSec:React.FC<any> =({bgLink})=> {
  const ref = useRef(null);
  

  useEffect(() => {
    const el:any = ref.current;
    const move = (mouse:any) => {
      el.style.transform = `translate(${mouse.clientX}px, ${mouse.clientY}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      ref={ref}
      style={{
        position: "fixed",
        top: -100,
        left: -100,
        translate: "-50% -50%",
        pointerEvents: "none",
        zIndex: 9999,
        backgroundImage: bgLink,
        backgroundSize: "contain",
        backgroundPosition: "center",
      }}
      className="whiteSec"
      layout
      animate={{opacity:[0,1],transition:{delay:0.5}}}

    />
  );

 
}

export default WhiteSec
