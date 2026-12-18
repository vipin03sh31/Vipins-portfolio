import { assemble } from "./portrait-particles";

// Sample the same locally hosted typeface as the hero. No additional image or WebGL context.
type Dot = {
  homeX: number; homeY: number; x: number; y: number;
  vx: number; vy: number; brightness: number; phase: number;
  scatterX: number; scatterY: number;
};
type Point = { x: number; y: number };

function sampleName(width: number, height: number) {
  const mask = document.createElement("canvas");
  const ctx = mask.getContext("2d", {willReadFrequently: true});
  if (!ctx) return null;
  const mobile = width < 720 && height > width;
  const lines = mobile ? ["VIPIN", "SHARMA"] : ["VIPIN SHARMA"];
  const family = getComputedStyle(document.body).fontFamily;
  ctx.font = "850 100px " + family;
  ctx.letterSpacing = "-3px";
  const ratio = Math.max(...lines.map(line => ctx.measureText(line).width)) / 100;
  const size = Math.min(width * .87 / ratio, height * .25, 260);
  const step = Math.max(2, Math.round(size / 34));
  const lineHeight = size * .86;
  mask.width = Math.ceil(size * ratio + step * 6);
  mask.height = Math.ceil(lineHeight * lines.length + step * 6);
  ctx.font = "850 " + size + "px " + family;
  ctx.letterSpacing = (-size * .03) + "px";
  ctx.textAlign = "center";
  lines.forEach((line, i) => {
    const metrics = ctx.measureText(line);
    const baseline = (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2;
    const y = mask.height / 2 + lineHeight * (i - (lines.length - 1) / 2);
    ctx.fillText(line, mask.width / 2, y + baseline);
  });
  const pixels = ctx.getImageData(0, 0, mask.width, mask.height).data;
  const dots: Dot[] = [];
  for (let y = 0; y < mask.height; y += step) {
    for (let x = 0; x < mask.width; x += step) {
      if (pixels[(y * mask.width + x) * 4 + 3] < 80) continue;
      const homeX = (width - mask.width) / 2 + x;
      const homeY = height * .445 - mask.height / 2 + y;
      const phase = Math.random() * Math.PI * 2;
      const reach = Math.random() * Math.min(width, height) * .64;
      dots.push({ homeX, homeY,
        x: homeX, y: homeY,
        scatterX: Math.cos(phase) * reach, scatterY: Math.sin(phase) * reach,
        vx: 0, vy: 0, phase, brightness: .72 + Math.random() * .28 });
    }
  }
  return {dots,step,span:lineHeight * lines.length};
}

export function particleName(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!width || !height) return;
  const field = sampleName(width, height);
  if (!field?.dots.length) return;
  const {dots, step, span} = field;
  const dpr = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const light = document.documentElement.dataset.theme === "light";
  const ink = ctx.createLinearGradient(0,height * .445 - span / 2,0,height * .445 + span / 2);
  ink.addColorStop(0, light ? "#060608" : "#ffffff");
  ink.addColorStop(.38, light ? "#111117" : "#f9fbff");
  ink.addColorStop(1, light ? "#3b4861" : "#9aaac7");
  const accent = getComputedStyle(canvas).getPropertyValue("--accent");
  const radius = Math.min(138, Math.max(62, width * .105));
  let pointer: Point | null = null;
  let burst: Point | null = null;
  let last = 0, raf = 0, movedAt = 0;
  const start = performance.now();
  let renderPortrait: ReturnType<typeof assemble>;

  function paint(now: number) {
    raf = requestAnimationFrame(paint);
    if (last && now - last < 14) return;
    const dt = last ? Math.min(2, (now - last) / 16.67) : 1;
    last = now;
    if (renderPortrait) return renderPortrait(now);
    const seconds = Math.max(0,(now - start) * .001);
    // Anchor the entrance to wall time, even on displays that drop frames.
    const scatter = Math.pow(Math.max(0, 1 - seconds / .94), 3.25);
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = ink;
    const dotSize = step * .88;
    const damping = Math.pow(.78,dt);
    // Restore the complete name when a visitor leaves the cursor over it.
    const strength = Math.min(1, Math.max(0, (movedAt + 820 - now) / 400));
    for (const p of dots) {
      if (!burst) {
        // A damped spring returns the displaced dots to their original letters.
        p.vx += (p.homeX - p.x) * .043 * dt;
        p.vy += (p.homeY - p.y) * .043 * dt;
        if (pointer && strength > 0) {
          const dx = p.x - pointer.x, dy = p.y - pointer.y;
          const dist2 = dx*dx + dy*dy;
          if (dist2 < radius * radius) {
            const distance = Math.sqrt(dist2) || 1;
            const push = Math.pow(1 - distance / radius, 2) * strength * (12 + p.brightness * 4 + 5 * Math.cos(p.phase)) * dt / distance;
            p.vx += (dx - dy * .4) * push;
            p.vy += (dy + dx * .4) * push;
          }
        }
        p.vx *= damping;
        p.vy *= damping;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      ctx.globalAlpha = p.brightness * (.92 + .08 * Math.sin(3 * seconds + p.phase));
      ctx.fillRect(p.x + p.scatterX * scatter, p.y + p.scatterY * scatter, dotSize, dotSize);
    }
    if (pointer && strength > 0 && !burst) {
      ctx.strokeStyle = accent;
      ctx.globalAlpha = .8 * strength;
      ctx.beginPath();
      ctx.arc(pointer.x,pointer.y,13,0,Math.PI * 2);
      ctx.stroke();
    }
  }
  paint(start);
  return {
    move(point:Point|null) {pointer = point; movedAt = performance.now()},
    toPortrait(photo:HTMLImageElement, portrait:HTMLImageElement) {
      renderPortrait = assemble(canvas,ctx,dots,step*.88,light,photo,portrait);
      return Boolean(renderPortrait);
    },
    release() {
      burst = pointer ?? {x:width/2,y:height*.445};
      for (const p of dots) {
        const dx = p.x - burst.x, dy = p.y - burst.y;
        const speed = (3 + Math.random() * 15) / (Math.hypot(dx,dy) || 1);
        p.vx = dx * speed + 3 * Math.cos(p.phase);
        p.vy = dy * speed + 5 * Math.sin(p.phase);
      }
    },
    dispose() {cancelAnimationFrame(raf)}
  };
}
