import { splitBlock } from "./hangulName";

const SIZE = 1080;
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif";

function glow(ctx, x, y, radius, color) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SIZE, SIZE);
}

function fit(ctx, text, weight, start, maxWidth) {
  let size = start;
  ctx.font = `${weight} ${size}px ${FONT}`;
  while (size > 18 && ctx.measureText(text).width > maxWidth) {
    size -= 6;
    ctx.font = `${weight} ${size}px ${FONT}`;
  }
  return size;
}

// Square picture for stories and chats: the name in Hangul, the name as typed, the site.
export function drawNameCard({ name, hangul, eyebrow, footer, link }) {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#0b1222";
  ctx.fillRect(0, 0, SIZE, SIZE);
  glow(ctx, 160, 120, 620, "rgba(56,189,248,0.40)");
  glow(ctx, 980, 200, 560, "rgba(168,85,247,0.40)");
  glow(ctx, 600, 1150, 640, "rgba(244,63,94,0.22)");

  const logo = ctx.createLinearGradient(80, 80, 176, 176);
  logo.addColorStop(0, "#38bdf8");
  logo.addColorStop(0.55, "#6366f1");
  logo.addColorStop(1, "#a855f7");
  ctx.fillStyle = logo;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(80, 80, 96, 96, 26) : ctx.rect(80, 80, 96, 96);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.font = `900 58px ${FONT}`;
  ctx.fillText("K", 128, 131);
  ctx.textAlign = "left";
  ctx.font = `900 52px ${FONT}`;
  ctx.fillText("K-TALIM", 202, 128);

  ctx.textAlign = "center";
  ctx.fillStyle = "#7dd3fc";
  ctx.font = `800 42px ${FONT}`;
  ctx.fillText(eyebrow, SIZE / 2, 330);

  ctx.fillStyle = "#fff";
  fit(ctx, hangul, 900, 230, SIZE - 140);
  ctx.fillText(hangul, SIZE / 2, 500);

  ctx.fillStyle = "rgba(255,255,255,0.75)";
  fit(ctx, name, 800, 70, SIZE - 200);
  ctx.fillText(name, SIZE / 2, 660);

  const letters = hangul.replace(/\s/g, "").split("").map((block) => splitBlock(block).join(" ")).join("  ·  ");
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  fit(ctx, letters, 700, 44, SIZE - 160);
  ctx.fillText(letters, SIZE / 2, 760);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = `800 36px ${FONT}`;
  ctx.fillText(footer, SIZE / 2, 920);
  ctx.fillStyle = "#7dd3fc";
  ctx.font = `900 40px ${FONT}`;
  ctx.fillText(link, SIZE / 2, 985);
  return canvas;
}
