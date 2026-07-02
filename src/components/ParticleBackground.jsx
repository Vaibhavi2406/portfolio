import React, { useCallback } from 'react';
import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";

const ParticleBackground = () => {
  const particlesInit = useCallback(async (engine) => {
    // you can initialize the tsParticles instance (engine) here, adding custom shapes or presets
    await loadFull(engine);
  }, []);

  const particlesOptions = {
    fullScreen: { enable: false },
    background: {
      color: { value: "transparent" }
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "repulse" },
        resize: true
      },
      modes: {
        repulse: { distance: 100, duration: 0.4 }
      }
    },
    particles: {
      color: { value: ["#9b5de5", "#00bbf9"] },
      links: { enable: true, distance: 150, color: "#ffffff", opacity: 0.2, width: 1 },
      move: { enable: true, speed: 1, direction: "none", random: false, straight: false, outModes: { default: "out" } },
      number: { value: 40 },
      opacity: { value: 0.5 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 3 } }
    }
  };

  return (
    <div className="particle-bg" style={{ position: "absolute", inset: 0, zIndex: -2 }}>
      <Particles id="tsparticles" init={particlesInit} options={particlesOptions} />
    </div>
  );
};

export default ParticleBackground;
