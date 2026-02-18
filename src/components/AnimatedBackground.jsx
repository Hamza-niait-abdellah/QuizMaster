import { useEffect, useRef } from "react";
import * as THREE from "three";
import NET from "vanta/dist/vanta.net.min";

function AnimatedBackground({ children }) {
  const vantaRef = useRef(null);
  const effectRef = useRef(null);

  useEffect(() => {
    if (!effectRef.current) {
      effectRef.current = NET({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: window.innerHeight, // ✅ مهم
        minWidth: window.innerWidth,   // ✅ مهم
        scale: 1,
        scaleMobile: 1,
        color: 0x9d9d2f,
        backgroundColor: 0x1b1b22,
        maxDistance: 15,
        spacing: 17,
      });
    }

    return () => {
      if (effectRef.current) effectRef.current.destroy();
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      style={{
        minHeight: "100vh",
        width: "100%",
        position: "relative",
      }}
    >
      {/* content فوق الخلفية */}
      <div style={{ position: "relative", zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
}

export default AnimatedBackground;
