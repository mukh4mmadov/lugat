import { NEW_YEAR_PHRASE } from "../data/newYear";

const BULBS = ["#E6BB62", "#FF6B6E", "#9FD0FF", "#EAF2FF", "#6BD6A5"];
const HAT_CONE = "M52 50C52 26 76 8 108 6c16 0 30 8 38 22 4 8 6 16 6 22z";

function seeded(seed) {
  let value = seed;
  return () => (value = (value * 16807) % 2147483647) / 2147483647;
}

export function drawSnow(ctx, width, height, count = 70) {
  const random = seeded(11);
  ctx.save();
  ctx.fillStyle = "#EAF2FF";
  for (let i = 0; i < count; i += 1) {
    const x = random() * width;
    const y = random() * height;
    const radius = 1.5 + random() * 4.5;
    ctx.globalAlpha = 0.18 + random() * 0.45;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawGarland(ctx, width, top = 14, sag = 30, segments = 6) {
  const span = width / segments;
  const point = (x0, t) => {
    const x1 = x0 + span;
    const cx = x0 + span / 2;
    const cy = top + sag * 2;
    const a = (1 - t) * (1 - t);
    const b = 2 * (1 - t) * t;
    const c = t * t;
    return [a * x0 + b * cx + c * x1, a * top + b * cy + c * top];
  };
  ctx.save();
  ctx.strokeStyle = "rgba(159,176,206,0.6)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < segments; i += 1) {
    const x0 = i * span;
    ctx.moveTo(x0, top);
    ctx.quadraticCurveTo(x0 + span / 2, top + sag * 2, x0 + span, top);
  }
  ctx.stroke();
  let index = 0;
  for (let i = 0; i < segments; i += 1) {
    for (const t of [0.2, 0.4, 0.6, 0.8]) {
      const [x, y] = point(i * span, t);
      const color = BULBS[index % BULBS.length];
      index += 1;
      ctx.shadowColor = color;
      ctx.shadowBlur = 18;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x, y + 9, 7, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawHat(ctx, x, y, width, angle = -0.2) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(width / 120, width / 120);
  ctx.translate(-100, -54);
  ctx.fillStyle = "#D12F3A";
  ctx.fill(new Path2D(HAT_CONE));
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(50, 44);
  ctx.lineTo(150, 44);
  ctx.arc(150, 54, 10, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(50, 64);
  ctx.arc(50, 54, 10, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(146, 26, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawGreeting(ctx, x, y, font, align = "right") {
  ctx.save();
  ctx.fillStyle = "#E6BB62";
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(NEW_YEAR_PHRASE.ko, x, y);
  ctx.restore();
}
