const ROWS = 34;
const COLUMNS = 84;
const NEAR_DEPTH = 1;
const FAR_DEPTH = 5.5;
const POINTER_RADIUS_PX = 150;
const POINTER_LIFT_PX = 46;
const ACCENT_THRESHOLD = 0.4;

export interface Point {
  x: number;
  y: number;
}

export interface DotFieldFrame {
  width: number;
  height: number;
  /** Animation time in milliseconds. */
  time: number;
  /** Cursor position in canvas pixels, or null when there is none. */
  pointer: Point | null;
  dotColor: string;
  accentColor: string;
}

/** Returns 0-1 for how strongly the cursor affects a dot. */
function getPointerInfluence(x: number, y: number, pointer: Point | null): number {
  if (!pointer) return 0;
  const distanceSquared = (x - pointer.x) ** 2 + (y - pointer.y) ** 2;
  return Math.exp(-distanceSquared / (2 * (POINTER_RADIUS_PX / 2) ** 2));
}

/**
 * Draws one frame of a rolling surface of dots, seen in perspective.
 * Dots near the cursor lift up and take the accent color.
 */
export function drawDotField(context: CanvasRenderingContext2D, frame: DotFieldFrame): void {
  const { width, height, time, pointer, dotColor, accentColor } = frame;
  const spread = Math.max(width, 900) * 2.6;
  context.clearRect(0, 0, width, height);

  for (let row = 0; row < ROWS; row += 1) {
    const nearness = row / (ROWS - 1);
    const depth = FAR_DEPTH + (NEAR_DEPTH - FAR_DEPTH) * nearness;
    const scale = 1 / depth;
    const size = 0.8 + scale * 2;
    const baseY = height * (0.08 + scale * 0.9);

    for (let column = 0; column < COLUMNS; column += 1) {
      const across = column / (COLUMNS - 1) - 0.5;
      const x = width / 2 + across * spread * (scale + 0.22);
      if (x < -size || x > width + size) continue;

      const swell =
        Math.sin(across * 13 + time * 0.0005 + depth * 1.1) * 0.6 +
        Math.sin(across * 7 - time * 0.00035 + depth * 2.3) * 0.4;
      const y = baseY + swell * height * 0.16 * (scale + 0.15);
      const influence = getPointerInfluence(x, y, pointer);

      context.globalAlpha = Math.min(1, 0.12 + scale * 0.4 + swell * -0.08 + influence * 0.6);
      context.fillStyle = influence > ACCENT_THRESHOLD ? accentColor : dotColor;
      context.fillRect(x, y - influence * POINTER_LIFT_PX, size, size);
    }
  }
  context.globalAlpha = 1;
}
