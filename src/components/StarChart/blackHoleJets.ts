const FRAME_COUNT = 12;
const TEXTURE_WIDTH = 112;
const TEXTURE_HEIGHT = 256;
export const JET_REACH = 0.64;
const JET_HALF_WIDTH = 0.085;
const JET_LENGTH = 0.52;
let jetFrames: HTMLCanvasElement[] | undefined;

function softStep(start: number, end: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function gaussian(distance: number, width: number) {
  const normalized = distance / width;
  return Math.exp(-normalized * normalized);
}

function buildFrames() {
  return Array.from({ length: FRAME_COUNT }, (_, index) => {
    const canvas = document.createElement("canvas");
    canvas.width = TEXTURE_WIDTH;
    canvas.height = TEXTURE_HEIGHT;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;

    const image = ctx.createImageData(TEXTURE_WIDTH, TEXTURE_HEIGHT);
    const phase = index / FRAME_COUNT * Math.PI * 2;
    for (let row = 0; row < TEXTURE_HEIGHT; row++) {
      const distance = (row + 0.5) / TEXTURE_HEIGHT;
      // Travelling waves brighten knots along a narrow spine. The broader
      // sheath expands and diffuses as it moves away from the disc.
      const advance = distance * 24 - phase * 2;
      const drift = (0.018 + 0.055 * distance) * Math.sin(advance * 0.5);
      const knots = (0.5 + 0.5 * Math.cos(advance + Math.sin(distance * 37 - phase * 3))) ** 3;
      const envelope = softStep(0, 0.13, distance) *
        (1 - softStep(0.60, 1, distance)) * (1 - 0.72 * distance);

      for (let column = 0; column < TEXTURE_WIDTH; column++) {
        const x = (column + 0.5) / TEXTURE_WIDTH * 2 - 1 - drift;
        const spine = (0.30 + 0.39 * knots) * gaussian(x, 0.05 + distance * 0.055);
        const filament = gaussian(x - Math.sin(advance) * (0.045 + distance * 0.16), 0.045 + distance * 0.04);
        const turbulence = 0.66 + 0.22 * Math.sin(advance * 2 - x * 18) +
          0.12 * Math.sin(distance * 72 + x * 27 - phase * 5);
        const sheath = (0.22 * turbulence + 0.13 * filament) * gaussian(x, 0.13 + distance * 0.34);
        const light = spine + sheath;
        const warmth = spine / Math.max(0.001, light);
        const offset = (row * TEXTURE_WIDTH + column) * 4;
        image.data[offset] = 123 + 129 * warmth;
        image.data[offset + 1] = 136 + 94 * warmth;
        image.data[offset + 2] = 179 + 33 * warmth;
        image.data[offset + 3] = 255 * (1 - Math.exp(-light * envelope)) *
          (1 - softStep(0.74, 0.98, Math.abs(x)));
      }
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  });
}

export function drawBlackHoleJets(
  ctx: CanvasRenderingContext2D, time: number, blackHoleWidth: number,
) {
  const frames = jetFrames ??= buildFrames();
  const halfWidth = blackHoleWidth * JET_HALF_WIDTH;
  ctx.save();
  ctx.rotate(-0.085);
  for (const side of [-1, 1]) {
    const position = ((time * 0.16 + (side === 1 ? 0.37 : 0)) % 1) * FRAME_COUNT;
    const index = Math.floor(position);
    const fraction = position - index;
    const brightness = side === -1 ? 1 : 0.72;
    const jetLength = blackHoleWidth * JET_LENGTH * (side === -1 ? 1 : 0.88);
    const launch = blackHoleWidth * (side === -1 ? JET_REACH - JET_LENGTH : 0.10);
    ctx.save();
    ctx.scale(1, side);
    ctx.globalAlpha = (1 - fraction) * brightness;
    ctx.drawImage(frames[index], -halfWidth, launch, halfWidth * 2, jetLength);
    ctx.globalAlpha = fraction * brightness;
    ctx.drawImage(frames[(index + 1) % FRAME_COUNT], -halfWidth, launch, halfWidth * 2, jetLength);
    ctx.restore();
  }
  ctx.restore();
}
