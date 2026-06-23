"use client";

import React, { useEffect, useRef } from "react";

export default function DroneBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class simulating a drone
    interface DroneParticle {
      x: number;
      y: number;
      originX: number;
      originY: number;
      targetX: number | null;
      targetY: number | null;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      alpha: number;
      blinkSpeed: number;
      blinkPhase: number;
    }

    const drones: DroneParticle[] = [];
    const droneCount = Math.min(100, Math.floor((width * height) / 15000)); // Cap it to keep performance solid
    const colors = ["#00f2fe", "#8a2be2", "#ff007f", "#fbbf24"];

    // Initialize particles
    for (let i = 0; i < droneCount; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      drones.push({
        x,
        y,
        originX: x,
        originY: y,
        targetX: null,
        targetY: null,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.3,
        blinkSpeed: Math.random() * 0.05 + 0.01,
        blinkPhase: Math.random() * Math.PI * 2,
      });
    }

    // Capture mouse coordinate
    const mouse = { x: -1000, y: -1000, radius: 120 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Dynamic formation shapes
    let formationTimer = 0;
    let currentFormation = 0; // 0: Wandering, 1: Star, 2: Cube, 3: Triangle

    const setFormation = (type: number) => {
      const centerX = width / 2;
      const centerY = height / 2;
      const size = Math.min(width, height) * 0.25;

      drones.forEach((drone, index) => {
        if (type === 0) {
          // Reset target (wandering)
          drone.targetX = null;
          drone.targetY = null;
        } else if (type === 1) {
          // Star formation
          const angle = (index / drones.length) * Math.PI * 2;
          const r = size * (0.6 + 0.4 * Math.sin(angle * 5));
          drone.targetX = centerX + Math.cos(angle) * r;
          drone.targetY = centerY + Math.sin(angle) * r;
        } else if (type === 2) {
          // Grid formation (drone grid alignment)
          const cols = Math.ceil(Math.sqrt(drones.length));
          const colWidth = size * 1.5 / cols;
          const rIdx = Math.floor(index / cols);
          const cIdx = index % cols;
          drone.targetX = centerX - (size * 0.75) + cIdx * colWidth;
          drone.targetY = centerY - (size * 0.75) + rIdx * colWidth;
        } else if (type === 3) {
          // Flight plane formation
          const t = index / drones.length;
          if (t < 0.3) {
            // Fuselage / center line
            drone.targetX = centerX;
            drone.targetY = centerY - size + t * 3.3 * size;
          } else if (t < 0.65) {
            // Left wing
            const wT = (t - 0.3) / 0.35;
            drone.targetX = centerX - wT * size;
            drone.targetY = centerY + (wT * 0.2 * size);
          } else {
            // Right wing
            const wT = (t - 0.65) / 0.35;
            drone.targetX = centerX + wT * size;
            drone.targetY = centerY + (wT * 0.2 * size);
          }
        }
      });
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Grid background
      ctx.strokeStyle = "rgba(0, 242, 254, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Check formation change timer (every 10 seconds / 600 frames)
      formationTimer++;
      if (formationTimer > 600) {
        formationTimer = 0;
        currentFormation = (currentFormation + 1) % 4;
        setFormation(currentFormation);
      }

      // Update and draw drones
      drones.forEach((drone) => {
        drone.blinkPhase += drone.blinkSpeed;
        const currentAlpha = drone.alpha * (0.6 + 0.4 * Math.sin(drone.blinkPhase));

        // Movement logic
        if (drone.targetX !== null && drone.targetY !== null) {
          // Smooth glide to formation targets
          drone.x += (drone.targetX - drone.x) * 0.05;
          drone.y += (drone.targetY - drone.y) * 0.05;
        } else {
          // Wander around
          drone.x += drone.vx;
          drone.y += drone.vy;

          // Bounce off boundary edges
          if (drone.x < 0 || drone.x > width) drone.vx *= -1;
          if (drone.y < 0 || drone.y > height) drone.vy *= -1;
        }

        // Push away from mouse
        const dx = drone.x - mouse.x;
        const dy = drone.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          drone.x += Math.cos(angle) * force * 2;
          drone.y += Math.sin(angle) * force * 2;
        }

        // Draw drone glowing point
        ctx.shadowBlur = 10;
        ctx.shadowColor = drone.color;
        ctx.fillStyle = drone.color;
        ctx.beginPath();
        ctx.arc(drone.x, drone.y, drone.radius, 0, Math.PI * 2);
        ctx.globalAlpha = currentAlpha;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0; // Reset shadow for line drawings
      });

      // Draw light beams (connections between close drones)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < drones.length; i++) {
        for (let j = i + 1; j < drones.length; j++) {
          const d1 = drones[i];
          const d2 = drones[j];
          const dist = Math.hypot(d1.x - d2.x, d1.y - d2.y);

          // Connect if they are within 90 pixels
          if (dist < 90) {
            const alpha = (1 - dist / 90) * 0.12;
            ctx.strokeStyle = d1.color; // Connect with color gradient or primary drone color
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(d1.x, d1.y);
            ctx.lineTo(d2.x, d2.y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // Run animation
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        pointerEvents: "none",
      }}
      className="no-print"
    />
  );
}
