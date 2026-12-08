// Coordinates and radii are in units of the central mass (G = c = 1).
// Trace the Schwarzschild orbit in the plane of each ray, then sample its
// intersections with a single inclined, optically thin emitting disc.
const SHADOW_RADIUS = Math.sqrt(27);
const REFERENCE_ARC_RADIUS = SHADOW_RADIUS * 1.5;
const INNER_RADIUS = 5.65;
const OUTER_RADIUS = 23;
const MAX_IMPACT = 25;
const ANGLE_STEP = 0.009;
const IMPACT_STEP = 0.018;
const ANGLE_SAMPLES = Math.ceil(3 * Math.PI / ANGLE_STEP) + 2;
const IMPACT_SAMPLES = Math.ceil(MAX_IMPACT / IMPACT_STEP) + 2;
const ORIGINAL_HALF_WIDTH = 24;
export const BLACK_HOLE_DISC_WIDTH_SCALE = 2;
const HALF_WIDTH = ORIGINAL_HALF_WIDTH * BLACK_HOLE_DISC_WIDTH_SCALE;
const HALF_HEIGHT = 14;
const DISC_TILT = 0.083;
const PHASE_COUNT = 8;

let cachedTexture: { base: HTMLCanvasElement; flow: HTMLCanvasElement[] } | undefined;

function smoothstep(low: number, high: number, value: number) {
  const t = Math.max(0, Math.min(1, (value - low) / (high - low)));
  return t * t * (3 - 2 * t);
}

function sampleDiscX(discX: number, discY: number) {
  const distance = Math.abs(discX);
  const join = 8;
  const blendWidth = 4;
  const extension = Math.max(0, distance - join);
  const easing = Math.min(extension / blendWidth, 1);
  // Integrate a smooth change in slope so the existing inner join stays put.
  const ramp = blendWidth * easing ** 3 * (1 - easing / 2) + Math.max(0, extension - blendWidth);
  const anchor = join + blendWidth / 2;
  const slope = (ORIGINAL_HALF_WIDTH - anchor) / (HALF_WIDTH - anchor);
  const plane = 1 - smoothstep(1.5, 5.5, Math.abs(discY));
  return Math.sign(discX) * (distance - ramp * (1 - slope) * plane);
}

function traceOrbits() {
  const orbits = new Float32Array(IMPACT_SAMPLES * ANGLE_SAMPLES);
  for (let column = 1; column < IMPACT_SAMPLES; column++) {
    const impact = column * IMPACT_STEP;
    const curvature = 3 / impact;
    const offset = column * ANGLE_SAMPLES;
    // u = impact / radius. Start at infinity, heading toward the hole.
    let u = 0;
    let velocity = 1;
    for (let i = 1; i < ANGLE_SAMPLES; i++) {
      const accelerated = velocity + (curvature * u * u - u) * ANGLE_STEP * 0.5;
      u += accelerated * ANGLE_STEP;
      if (u <= 0 || u >= impact * 0.5) break;
      velocity = accelerated + (curvature * u * u - u) * ANGLE_STEP * 0.5;
      orbits[offset + i] = u;
    }
  }
  return orbits;
}

function inverseRadiusAtRayAngle(orbits: Float32Array, impact: number, angle: number) {
  const impactIndex = impact / IMPACT_STEP;
  const column = Math.floor(impactIndex);
  const impactBlend = impactIndex - column;
  const index = angle / ANGLE_STEP;
  const sample = Math.floor(index);
  const offset = column * ANGLE_SAMPLES + sample;
  const nextOffset = offset + ANGLE_SAMPLES;
  const a = orbits[offset], b = orbits[offset + 1];
  const c = orbits[nextOffset], d = orbits[nextOffset + 1];
  const angleBlend = index - sample;
  const left = a && b ? a + (b - a) * angleBlend : 0;
  const right = c && d ? c + (d - c) * angleBlend : 0;
  // Keep capture/escape boundaries sharp while smoothing the emitting bands.
  if (!left || !right) return impactBlend < 0.5 ? left : right;
  return left + (right - left) * impactBlend;
}

export function getBlackHoleTexture() {
  if (cachedTexture) return cachedTexture;

  const canvas = document.createElement("canvas");
  canvas.width = HALF_WIDTH * 24;
  canvas.height = HALF_HEIGHT * 24;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { base: canvas, flow: [] };

  const image = ctx.createImageData(canvas.width, canvas.height);
  const flow = Array.from({ length: PHASE_COUNT }, () => ctx.createImageData(canvas.width, canvas.height));
  const phaseCos = flow.map((_, i) => Math.cos(i * 2 * Math.PI / PHASE_COUNT));
  const phaseSin = flow.map((_, i) => Math.sin(i * 2 * Math.PI / PHASE_COUNT));
  const orbits = traceOrbits();
  const sinTilt = Math.sin(DISC_TILT), cosTilt = Math.cos(DISC_TILT);
  const rotation = -0.085;
  const cosRotation = Math.cos(rotation), sinRotation = Math.sin(rotation);

  for (let row = 0; row < canvas.height; row++) {
    for (let column = 0; column < canvas.width; column++) {
      const px = ((column + 0.5) / canvas.width * 2 - 1) * HALF_WIDTH;
      const py = ((row + 0.5) / canvas.height * 2 - 1) * HALF_HEIGHT;
      const impact = Math.hypot(px, py);
      const discY = -px * sinRotation + py * cosRotation;
      const discX = sampleDiscX(px * cosRotation + py * sinRotation, discY);
      const rayImpact = Math.hypot(discX, discY);
      let light = 0;
      let flowCos = 0, flowSin = 0;
      if (rayImpact > 0.35 && rayImpact < MAX_IMPACT) {
        const x = discX / rayImpact;
        const y = discY / rayImpact;
        const outsideShadow = smoothstep(SHADOW_RADIUS, SHADOW_RADIUS + 0.5, impact);
        const firstCrossing = Math.atan2(-sinTilt, -cosTilt * y) + Math.PI;
        const arc = smoothstep(0.10, 0.42, Math.abs(y));
        const outerFeather = smoothstep(REFERENCE_ARC_RADIUS, REFERENCE_ARC_RADIUS + 4.0, rayImpact);
        const arcOffset = (y < 0 ? 1.02 : 0.9) * arc * outsideShadow * (1 - outerFeather);
        const sampleImpact = Math.min(MAX_IMPACT, rayImpact + arcOffset);

        for (let crossing = 0; crossing < 3; crossing++) {
          const angle = firstCrossing + crossing * Math.PI;
          const inverseRadius = inverseRadiusAtRayAngle(orbits, sampleImpact, angle);
          if (!inverseRadius) continue;
          const radius = sampleImpact / inverseRadius;
          if (radius < INNER_RADIUS || radius > OUTER_RADIUS) continue;

          const azimuth = Math.atan2(Math.cos(angle) / cosTilt, x * Math.sin(angle));
          const edge = smoothstep(INNER_RADIUS, 7.2, radius) * (1 - smoothstep(14, OUTER_RADIUS, radius));
          const falloff = Math.pow(8.6 / radius, 2.65);
          const spiral = Math.sin(radius * 1.75 + Math.sin(azimuth * 3 - radius * 0.43) * 2.1);
          const grain = Math.sin(radius * 6.4 - azimuth * 7 + Math.sin(azimuth * 9) * 1.6);
          const filaments = 0.76 + 0.16 * spiral + 0.08 * grain;
          const asymmetry = 0.88 + 0.16 * Math.cos(azimuth + 2);
          const emission = edge * falloff * filaments * asymmetry * (crossing ? 0.86 / crossing : 1);
          light += emission;
          const filamentPhase = azimuth * 3 + radius * 1.4 + Math.sin(radius * 2.1 + azimuth * 4) * 0.9;
          flowCos += emission * Math.cos(filamentPhase);
          flowSin += emission * Math.sin(filamentPhase);
        }
        // Let the softer outer light extend beyond the main luminous rim.
        const feather = 1 - outerFeather * arc * 0.66;
        light *= feather;
        flowCos *= feather;
        flowSin *= feather;
      }

      const shadow = 1 - smoothstep(SHADOW_RADIUS - 0.06, SHADOW_RADIUS + 0.06, impact);
      const wings = (1 - smoothstep(7.25, 18, Math.abs(discX)) * 0.84) *
        (1 - smoothstep(HALF_WIDTH - 4, HALF_WIDTH, Math.abs(px)));
      light *= wings;
      const photonRim = Math.exp(-Math.pow((impact - SHADOW_RADIUS - 0.16) / 0.13, 2)) * 0.060;
      const glow = 1 - Math.exp(-light * 2.4 - photonRim);
      const alpha = shadow + (1 - shadow) * glow;
      if (alpha < 0.002) continue;

      const heat = smoothstep(0.04, 0.82, glow);
      const energy = glow / alpha;
      const offset = (row * canvas.width + column) * 4;
      image.data[offset] = 4 + energy * (240 + 11 * heat);
      image.data[offset + 1] = 4 + energy * (149 + 93 * heat);
      image.data[offset + 2] = 11 + energy * (90 + 138 * heat);
      image.data[offset + 3] = alpha * 255;

      if (light < 0.006) continue;
      for (let i = 0; i < PHASE_COUNT; i++) {
        const wave = flowCos * phaseCos[i] + flowSin * phaseSin[i];
        const movingLight = (light + wave * wings) * 0.5;
        const motionAlpha = (1 - Math.exp(-movingLight * 2.6)) * 0.31;
        const pixels = flow[i].data;
        pixels[offset] = 255;
        pixels[offset + 1] = 202 + 37 * heat;
        pixels[offset + 2] = 150 + 70 * heat;
        pixels[offset + 3] = motionAlpha * 255;
      }
    }
  }

  ctx.putImageData(image, 0, 0);
  const flowCanvases = flow.map(frame => {
    const layer = document.createElement("canvas");
    layer.width = canvas.width;
    layer.height = canvas.height;
    layer.getContext("2d")?.putImageData(frame, 0, 0);
    return layer;
  });
  cachedTexture = { base: canvas, flow: flowCanvases };
  return cachedTexture;
}
