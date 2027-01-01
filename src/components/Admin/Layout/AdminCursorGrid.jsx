import { useEffect, useRef } from "react";

const CELL_SIZE = 75;
const CELL_LIFETIME = 900;

const AdminCursorGrid = ({ theme }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const litCells = new Map();
    let frameId = null;
    let pixelRatio = 1;
    let previousPointer = null;
    const cellColor = theme === "light" ? "124, 58, 237" : "216, 180, 254";
    const lineColor = theme === "light" ? "91, 33, 182" : "245, 230, 255";

    const resizeCanvas = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * pixelRatio);
      canvas.height = Math.round(window.innerHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const lightCell = (x, y, now) => {
      const column = Math.floor(x / CELL_SIZE);
      const row = Math.floor(y / CELL_SIZE);

      for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
        for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
          const distance = Math.hypot(offsetX, offsetY);
          const strength = Math.max(0.18, 1 - distance * 0.3);
          const cellColumn = column + offsetX;
          const cellRow = row + offsetY;
          const key = `${cellColumn}:${cellRow}`;
          litCells.delete(key);
          litCells.set(key, {
            column: cellColumn,
            row: cellRow,
            time: now,
            strength,
          });
        }
      }

      while (litCells.size > 180) {
        litCells.delete(litCells.keys().next().value);
      }
    };

    const drawCells = (now) => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const [key, cell] of litCells) {
        const age = (now - cell.time) / CELL_LIFETIME;
        if (age >= 1) {
          litCells.delete(key);
          continue;
        }

        const intensity = cell.strength * (1 - age) ** 2;
        const x = cell.column * CELL_SIZE;
        const y = cell.row * CELL_SIZE;
        const inset = 1;
        const centerGlow = context.createRadialGradient(
          x + CELL_SIZE / 2,
          y + CELL_SIZE / 2,
          0,
          x + CELL_SIZE / 2,
          y + CELL_SIZE / 2,
          CELL_SIZE * 0.8,
        );
        centerGlow.addColorStop(0, `rgba(${cellColor}, ${intensity * 0.2})`);
        centerGlow.addColorStop(1, `rgba(${cellColor}, 0)`);

        context.fillStyle = centerGlow;
        context.fillRect(x + inset, y + inset, CELL_SIZE - inset * 2, CELL_SIZE - inset * 2);
        context.strokeStyle = `rgba(${lineColor}, ${intensity * 0.55})`;
        context.lineWidth = 1;
        context.strokeRect(
          x + inset + 0.5,
          y + inset + 0.5,
          CELL_SIZE - inset * 2 - 1,
          CELL_SIZE - inset * 2 - 1,
        );
      }

      if (litCells.size) {
        frameId = window.requestAnimationFrame(drawCells);
      } else {
        frameId = null;
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

      const now = performance.now();
      const canConnect =
        previousPointer && now - previousPointer.time < 120;
      if (canConnect) {
        const distance = Math.hypot(
          event.clientX - previousPointer.x,
          event.clientY - previousPointer.y,
        );
        const steps = Math.min(Math.ceil(distance / (CELL_SIZE / 3)), 20);

        for (let step = 1; step <= steps; step += 1) {
          const progress = step / steps;
          lightCell(
            previousPointer.x + (event.clientX - previousPointer.x) * progress,
            previousPointer.y + (event.clientY - previousPointer.y) * progress,
            now,
          );
        }
      } else {
        lightCell(event.clientX, event.clientY, now);
      }

      previousPointer = { x: event.clientX, y: event.clientY, time: now };
      if (frameId === null) frameId = window.requestAnimationFrame(drawCells);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="admin-cursor-grid"
      aria-hidden="true"
    />
  );
};

export default AdminCursorGrid;
