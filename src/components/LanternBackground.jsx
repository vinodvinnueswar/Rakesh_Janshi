import React, { useRef, useEffect } from "react";

const LanternBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const lanternCount = 40;

    const lanterns = [];

    class Lantern {
      constructor() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * height;
        this.size = 20 + Math.random() * 25;
        this.speed = 0.3 + Math.random() * 0.7;
        this.swing = Math.random() * 2;
        this.angle = Math.random() * Math.PI * 2;
      }

      update() {
        this.y -= this.speed;
        this.angle += 0.01;
        this.x += Math.sin(this.angle) * this.swing;

        if (this.y < -50) {
          this.y = height + 50;
          this.x = Math.random() * width;
        }
      }

      draw() {
        ctx.save();

        ctx.translate(this.x, this.y);

        // glow
        const glow = ctx.createRadialGradient(
          0,
          0,
          0,
          0,
          0,
          this.size * 2
        );

        glow.addColorStop(0, "rgba(255,200,120,0.8)");
        glow.addColorStop(1, "rgba(255,150,50,0)");

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, this.size * 2, 0, Math.PI * 2);
        ctx.fill();

        // lantern body
        ctx.fillStyle = "#ff9933";
        ctx.fillRect(-this.size / 2, -this.size / 1.5, this.size, this.size);

        // lantern top
        ctx.fillStyle = "#ffcc66";
        ctx.fillRect(-this.size / 2, -this.size / 1.8, this.size, this.size / 6);

        // flame
        ctx.beginPath();
        ctx.arc(0, this.size / 4, this.size / 6, 0, Math.PI * 2);
        ctx.fillStyle = "#ffd27f";
        ctx.fill();

        ctx.restore();
      }
    }

    for (let i = 0; i < lanternCount; i++) {
      lanterns.push(new Lantern());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      lanterns.forEach((lantern) => {
        lantern.update();
        lantern.draw();
      });

      requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener("resize", () => {
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width;
      canvas.height = height;
    });
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: -2,
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(circle at bottom, #0a0a1f 0%, #000000 70%)"
      }}
    />
  );
};

export default LanternBackground;