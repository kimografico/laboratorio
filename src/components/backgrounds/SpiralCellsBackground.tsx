import {
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";

type Point = {
  x: number;
  y: number;
};

export interface SpiralCellsBackgroundProps {
  density?: number;
  spacing?: number;
  irregularity?: number;
  lineIrregularity?: number;
  cellGap?: number;
  lineWidth?: number;
  opacity?: number;
  interactionStrength?: number;
  seed?: number;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_DENSITY = 54;
const DEFAULT_SPACING = 7;
const DEFAULT_IRREGULARITY = 0.8;
const DEFAULT_LINE_IRREGULARITY = 0.6;
const DEFAULT_CELL_GAP = 7.5;
const DEFAULT_LINE_WIDTH = 1.1;
const DEFAULT_OPACITY = 0.15;
const DEFAULT_INTERACTION_STRENGTH = 2;
const DEFAULT_SEED = 12345;

const MIN_CELL_AREA = 30;
const MIN_RING_AREA = 10;
const SAMPLES_PER_TURN = 60;
const POINTER_EFFECT_RADIUS = 180;

function seededRandom(seed: number): () => number {
  let state = seed >>> 0;

  return () => {
    state += 0x6d2b79f5;

    let t = state;

    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function polygonArea(polygon: Point[]): number {
  let area = 0;

  for (let i = 0; i < polygon.length; i++) {
    const a = polygon[i];
    const b = polygon[(i + 1) % polygon.length];

    area += a.x * b.y - b.x * a.y;
  }

  return area / 2;
}

function distance(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpPoint(a: Point, b: Point, t: number): Point {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
  };
}

function clipPolygon(polygon: Point[], normal: Point, threshold: number): Point[] {
  if (polygon.length === 0) {
    return [];
  }

  const result: Point[] = [];

  const value = (point: Point): number => point.x * normal.x + point.y * normal.y - threshold;

  for (let i = 0; i < polygon.length; i++) {
    const current = polygon[i];
    const next = polygon[(i + 1) % polygon.length];

    const currentValue = value(current);
    const nextValue = value(next);

    const currentInside = currentValue >= 0;
    const nextInside = nextValue >= 0;

    if (currentInside) {
      result.push(current);
    }

    if (currentInside !== nextInside) {
      const t = currentValue / (currentValue - nextValue);

      result.push(lerpPoint(current, next, t));
    }
  }

  return result;
}

function createVoronoiCell(site: Point, sites: Point[], width: number, height: number): Point[] {
  let polygon: Point[] = [
    { x: 0, y: 0 },
    { x: width, y: 0 },
    { x: width, y: height },
    { x: 0, y: height },
  ];

  for (const other of sites) {
    if (other === site) {
      continue;
    }

    const dx = other.x - site.x;
    const dy = other.y - site.y;

    const midpoint = {
      x: (site.x + other.x) / 2,
      y: (site.y + other.y) / 2,
    };

    /*
     * Queremos conservar el lado del bisector
     * que contiene a `site`.
     */
    const normal = {
      x: -dx,
      y: -dy,
    };

    const threshold = midpoint.x * normal.x + midpoint.y * normal.y;

    polygon = clipPolygon(polygon, normal, threshold);

    if (polygon.length < 3) {
      return [];
    }
  }

  if (polygonArea(polygon) < 0) {
    polygon.reverse();
  }

  return polygon;
}

function insetConvexPolygon(polygon: Point[], amount: number): Point[] {
  let result = [...polygon];

  for (let i = 0; i < polygon.length; i++) {
    const a = polygon[i];
    const b = polygon[(i + 1) % polygon.length];

    const dx = b.x - a.x;
    const dy = b.y - a.y;

    const length = Math.hypot(dx, dy);

    if (length === 0) {
      continue;
    }

    /*
     * Polígono CCW:
     * la normal izquierda apunta al interior.
     */
    const normal = {
      x: -dy / length,
      y: dx / length,
    };

    const threshold = a.x * normal.x + a.y * normal.y + amount;

    result = clipPolygon(result, normal, threshold);

    if (result.length < 3) {
      return [];
    }
  }

  return result;
}

function perimeterLength(polygon: Point[]): number {
  let total = 0;

  for (let i = 0; i < polygon.length; i++) {
    total += distance(polygon[i], polygon[(i + 1) % polygon.length]);
  }

  return total;
}

function pointOnPerimeter(polygon: Point[], t: number): Point {
  const total = perimeterLength(polygon);

  if (total === 0) {
    return polygon[0];
  }

  let target = (((t % 1) + 1) % 1) * total;

  for (let i = 0; i < polygon.length; i++) {
    const a = polygon[i];
    const b = polygon[(i + 1) % polygon.length];

    const edgeLength = distance(a, b);

    if (target <= edgeLength) {
      return lerpPoint(a, b, target / edgeLength);
    }

    target -= edgeLength;
  }

  return polygon[0];
}

function createInsetRings(polygon: Point[], spacing: number): Point[][] {
  const rings: Point[][] = [polygon];
  const step = Number.isFinite(spacing) ? Math.max(0.5, spacing) : DEFAULT_SPACING;

  let amount = step;

  while (true) {
    const inset = insetConvexPolygon(polygon, amount);

    if (inset.length < 3 || Math.abs(polygonArea(inset)) < MIN_RING_AREA) {
      break;
    }

    rings.push(inset);
    amount += step;
  }

  return rings;
}

function drawSpiral(
  polygon: Point[],
  spacing: number,
  phase: number,
  lineIrregularity: number,
): Point[] {
  const rings = createInsetRings(polygon, spacing);

  if (rings.length < 2) {
    return [];
  }

  const turns = rings.length - 1;
  const totalSamples = turns * SAMPLES_PER_TURN;
  const center = { x: 0, y: 0 };

  for (const vertex of polygon) {
    center.x += vertex.x / polygon.length;
    center.y += vertex.y / polygon.length;
  }

  const path: Point[] = [];

  for (let i = 0; i <= totalSamples; i++) {
    const progress = i / totalSamples;
    const exactTurn = progress * turns;

    const ringIndex = Math.min(Math.floor(exactTurn), rings.length - 2);

    const localTurn = exactTurn - ringIndex;

    /*
     * t recorre una vuelta completa.
     *
     * Mientras avanza por esa vuelta,
     * interpolamos entre el offset exterior
     * y el siguiente offset interior.
     *
     * Esto es lo que convierte los "anillos"
     * en una única espiral.
     */
    const t = (exactTurn + phase) % 1;

    const outerPoint = pointOnPerimeter(rings[ringIndex], t);

    const innerPoint = pointOnPerimeter(rings[ringIndex + 1], t);

    const point = lerpPoint(outerPoint, innerPoint, localTurn);
    const wave =
      Math.sin(exactTurn * 17 + phase * Math.PI * 2) * 0.55 +
      Math.sin(exactTurn * 31 + phase * 7.4) * 0.3 +
      Math.sin(exactTurn * 47 + phase * 13.2) * 0.15;
    const dx = point.x - center.x;
    const dy = point.y - center.y;
    const length = Math.hypot(dx, dy) || 1;
    const offset = wave * spacing * lineIrregularity * 0.45;
    point.x += (dx / length) * offset;
    point.y += (dy / length) * offset;

    path.push(point);
  }

  return path;
}

function generateSites(
  width: number,
  height: number,
  density: number,
  irregularity: number,
  random: () => number,
): Point[] {
  const area = width * height;

  const targetCells = Math.max(4, Math.round(density * (area / 1_000_000)));

  const cellSize = Math.sqrt(area / targetCells);

  const columns = Math.ceil(width / cellSize);

  const rows = Math.ceil(height / cellSize);

  const sites: Point[] = [];

  for (let row = -1; row <= rows; row++) {
    for (let column = -1; column <= columns; column++) {
      const jitter = cellSize * irregularity;

      sites.push({
        x: (column + 0.5) * cellSize + (random() - 0.5) * jitter,
        y: (row + 0.5) * cellSize + (random() - 0.5) * jitter,
      });
    }
  }

  return sites;
}

export default function SpiralCellsBackground({
  density = DEFAULT_DENSITY,
  spacing = DEFAULT_SPACING,
  irregularity = DEFAULT_IRREGULARITY,
  lineIrregularity = DEFAULT_LINE_IRREGULARITY,
  cellGap = DEFAULT_CELL_GAP,
  lineWidth = DEFAULT_LINE_WIDTH,
  opacity = DEFAULT_OPACITY,
  interactionStrength = DEFAULT_INTERACTION_STRENGTH,
  seed = DEFAULT_SEED,
  className,
  style,
}: SpiralCellsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<Point | null>(null);
  const renderRef = useRef<() => void>(() => {});
  const renderFrameRef = useRef<number | null>(null);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>): void => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    scheduleRender();
  };

  const handlePointerLeave = (): void => {
    pointerRef.current = null;
    scheduleRender();
  };

  const scheduleRender = (): void => {
    if (renderFrameRef.current !== null) {
      return;
    }

    renderFrameRef.current = requestAnimationFrame(() => {
      renderFrameRef.current = null;
      renderRef.current();
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    const shapeCanvas = document.createElement("canvas");
    const shapeContext = shapeCanvas.getContext("2d");

    if (!shapeContext) {
      return;
    }

    let paths: Point[][] = [];

    const draw = (): void => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      if (width === 0 || height === 0) {
        return;
      }

      shapeContext.setTransform(
        canvas.width / width,
        0,
        0,
        canvas.height / height,
        0,
        0,
      );
      shapeContext.clearRect(0, 0, width, height);

      const computedStyle = getComputedStyle(canvas);
      shapeContext.strokeStyle = computedStyle.color;
      shapeContext.lineJoin = "round";
      shapeContext.lineCap = "round";
      shapeContext.globalAlpha = 1;
      shapeContext.globalCompositeOperation = "source-over";
      const pointer = pointerRef.current;
      const force = Number.isFinite(interactionStrength) ? Math.max(0, interactionStrength) : 0;

      for (const path of paths) {
        for (let i = 1; i < path.length; i++) {
          const from = path[i - 1];
          const to = path[i];
          const midX = (from.x + to.x) / 2;
          const midY = (from.y + to.y) / 2;
          const distance = pointer ? Math.hypot(midX - pointer.x, midY - pointer.y) : Infinity;
          const widthFactor = distance < POINTER_EFFECT_RADIUS ? 1 - distance / POINTER_EFFECT_RADIUS : 0;

          shapeContext.beginPath();
          shapeContext.lineWidth = lineWidth + force * widthFactor;
          shapeContext.moveTo(from.x, from.y);
          shapeContext.lineTo(to.x, to.y);
          shapeContext.stroke();
        }
      }

      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      context.clearRect(0, 0, width, height);
      context.globalAlpha = Number.isFinite(opacity)
        ? Math.min(1, Math.max(0, opacity))
        : DEFAULT_OPACITY;
      context.globalCompositeOperation = "source-over";
      context.drawImage(shapeCanvas, 0, 0, width, height);
      context.globalAlpha = 1;
    };

    renderRef.current = draw;

    const render = (): void => {
      const rect = canvas.getBoundingClientRect();

      const width = rect.width;
      const height = rect.height;

      if (width === 0 || height === 0) {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);

      canvas.height = Math.round(height * dpr);

      shapeCanvas.width = canvas.width;
      shapeCanvas.height = canvas.height;

      const random = seededRandom(seed);

      const sites = generateSites(width, height, density, irregularity, random);
      paths = [];

      for (const site of sites) {
        const cell = createVoronoiCell(site, sites, width, height);

        if (cell.length < 3 || Math.abs(polygonArea(cell)) < MIN_CELL_AREA) {
          continue;
        }

        const separatedCell = cellGap > 0 ? insetConvexPolygon(cell, cellGap / 2) : cell;

        if (separatedCell.length < 3) {
          continue;
        }

        const path = drawSpiral(separatedCell, spacing, random(), Math.max(0, lineIrregularity));

        if (path.length > 1) {
          paths.push(path);
        }
      }

      draw();
    };

    render();

    const resizeObserver = new ResizeObserver(render);

    resizeObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
      renderRef.current = () => {};

      if (renderFrameRef.current !== null) {
        cancelAnimationFrame(renderFrameRef.current);
        renderFrameRef.current = null;
      }
    };
  }, [density, spacing, irregularity, lineIrregularity, cellGap, lineWidth, opacity, interactionStrength, seed]);

  return (
    <div
      className={`bg-canvas ${className ?? ""}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ position: "relative", width: "100%", height: "100%" }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          backgroundColor: "var(--panel)",
          ...style,
        }}
      />
    </div>
  );
}
