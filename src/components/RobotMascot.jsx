/**
 * What: the pixel robot companion, drawn on a small canvas. Its eyes look
 * toward the pointer, it blinks, its thruster flickers and it bobs by a pixel.
 * With reduced motion turned on it is drawn still (the eyes still follow).
 * Data from: n/a (drawn in code, so there is no image file).
 * Used by: src/App.jsx, which moves it around the page.
 */
import { useEffect, useRef } from "react";

const WIDTH = 24;
const HEIGHT = 28;
const SCALE = 3;

function draw(ctx, { tick, lookX, lookY }) {
  const rect = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const bob = Math.floor(tick / 5) % 2;
  const flame = tick % 2;
  const blinking = tick % 32 === 31;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  const y = 1 + bob;

  // Antenna
  rect(11, y + 2, 2, 3, "#aab2c8");
  rect(11, y, 2, 2, Math.floor(tick / 4) % 2 ? "#ef6f6c" : "#ffd166");
  // Head, ears and face screen
  rect(5, y + 5, 14, 1, "#e8ecf6");
  rect(4, y + 6, 16, 10, "#e8ecf6");
  rect(2, y + 8, 2, 5, "#8f98b8");
  rect(20, y + 8, 2, 5, "#8f98b8");
  rect(6, y + 7, 12, 8, "#1b2040");
  // Eyes
  const eyeY = y + 9 + lookY + (blinking ? 1 : 0);
  rect(8 + lookX, eyeY, 2, blinking ? 1 : 3, "#5ce1e6");
  rect(14 + lookX, eyeY, 2, blinking ? 1 : 3, "#5ce1e6");
  // Body, chest light and arms
  rect(9, y + 16, 6, 1, "#8f98b8");
  rect(7, y + 17, 10, 5, "#c5ccde");
  rect(11, y + 18, 2, 2, "#5ce1e6");
  rect(4, y + 17, 2, 4, "#8f98b8");
  rect(18, y + 17, 2, 4, "#8f98b8");
  // Thruster
  rect(9, y + 22, 6, 1, "#8f98b8");
  rect(10, y + 23, 4, 1 + flame, "#ff9f43");
  rect(11, y + 23, 2, 2 + flame, "#ffd166");
}

const RobotMascot = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const state = { tick: 0, lookX: 0, lookY: 0 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const look = (e) => {
      const box = canvas.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      state.lookX = Math.abs(dx) < 20 ? 0 : Math.sign(dx);
      state.lookY = Math.abs(dy) < 30 ? 0 : Math.sign(dy);
      draw(ctx, state);
    };

    draw(ctx, state);
    window.addEventListener("pointermove", look);
    const timer = reduced
      ? undefined
      : setInterval(() => {
          state.tick += 1;
          draw(ctx, state);
        }, 130);

    return () => {
      window.removeEventListener("pointermove", look);
      clearInterval(timer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={WIDTH}
      height={HEIGHT}
      style={{
        width: WIDTH * SCALE,
        height: HEIGHT * SCALE,
        imageRendering: "pixelated",
        display: "block",
      }}
    />
  );
};

export default RobotMascot;
