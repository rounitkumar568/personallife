import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

export default function Celebration() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    const myConfetti = confetti.create(canvas, {
      resize: true,
      useWorker: true,
    });

    const duration = 6000;
    const end = Date.now() + duration;

    (function frame() {
      myConfetti({
        particleCount: 6,
        angle: 90,
        spread: 80,
        startVelocity: 35,
        origin: { x: Math.random(), y: 0 },
        colors: ["#ff4d6d", "#ff85a1", "#ffc2d1"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  return (
    <div className="celebration-page">
      {/* CONFETTI CANVAS */}
      <canvas ref={canvasRef} className="confetti-canvas" />

      <h1 className="celebration-title">I Knew You&apos;d Say Yes! 🎉</h1>

      <p className="celebration-sub">
        💖 Happy Valentine&apos;s Day, Sneha! 💖
      </p>

      <div className="love-card">
        <p>
          You are the most amazing person in my life. Every moment with you
          feels magical, and I&apos;m so grateful to have you. Here&apos;s to
          us, to love, and to forever. 🥰
        </p>

        <h2>I love you, Sneha ❤️</h2>
      </div>
    </div>
  );
}
