"use client";

import { useEffect, useRef } from "react";

// A glowing dot-matrix world map with language links arcing out of Indore.
// Coastlines are simplified [lon, lat] outlines; the map is equirectangular,
// cropped to latitudes 80N..58S.

export type LL = [number, number];

export const LAND: LL[][] = [
  // North America
  [[-168,66],[-162,70],[-156,71.5],[-141,70],[-128,70],[-115,68],[-95,72],[-85,70],[-80,63],[-94,59],[-90,57],[-82,55],[-79,52],[-77,60],[-70,61],[-64,60],[-61,56],[-56,52],[-60,47],[-66,45],[-70,42],[-74,40],[-76,37],[-76,35],[-81,31],[-80,26],[-82,27],[-84,30],[-89,30],[-94,29],[-97,26],[-97,21],[-95,18.5],[-91,19],[-87,21],[-88,16],[-84,15],[-83,10],[-79,9],[-77,8],[-80,7.5],[-84,9],[-86,12],[-92,14],[-96,16],[-105,20],[-106,23],[-109,26],[-112,29],[-114.5,31.5],[-112,27],[-110,23],[-112,25],[-115,28],[-117,32.5],[-121,35],[-124,40],[-124,47],[-127,50],[-132,55],[-138,59],[-146,61],[-152,59],[-158,57],[-164,55],[-158,58],[-162,60],[-166,62],[-165,65]],
  // Arctic islands
  [[-90,74],[-80,73],[-68,70],[-62,67],[-66,63],[-72,66],[-80,70],[-90,70]],
  [[-120,77],[-100,79],[-85,80],[-75,77],[-95,76],[-110,74],[-122,72],[-125,74]],
  // Greenland
  [[-73,78],[-60,82],[-35,83.5],[-20,82],[-18,76],[-22,70],[-30,68],[-40,65],[-44,60],[-50,62],[-53,67],[-55,71],[-62,76],[-70,77]],
  // Caribbean
  [[-85,21.8],[-82,23.2],[-77,22],[-74.2,20.1],[-77.5,19.9],[-80,21.7]],
  [[-74.5,18.4],[-72.8,19.9],[-69,19.8],[-68.3,18.5],[-71.5,17.6]],
  // South America
  [[-80,8.5],[-77,8],[-72,12],[-64,10.5],[-60,8.5],[-52,5],[-50,0],[-44,-2.5],[-35,-5],[-35,-9],[-39,-15],[-41,-22],[-48,-26],[-53,-34],[-58,-35],[-57,-38],[-62,-39],[-65,-42],[-65,-46],[-68,-50],[-69,-53],[-68,-55],[-72,-54],[-75,-50],[-74,-43],[-73,-37],[-71,-30],[-70,-18],[-76,-14],[-80,-6],[-81,-3],[-80,0],[-78,2],[-78,7]],
  // Iceland, Britain, Ireland
  [[-24,65.5],[-22,66.5],[-16,66.5],[-13.5,65],[-18,63.4],[-22.5,63.8]],
  [[-5.7,50],[1.5,51],[1.7,52.7],[0,53.5],[-2,55.8],[-1.8,57.6],[-3.5,58.6],[-5,58.6],[-6.2,56.5],[-5,55],[-3,54],[-4.5,53.3],[-4.5,52],[-5.2,51.6]],
  [[-6,52],[-6,54],[-7.5,55.3],[-10,54],[-10,51.6],[-8,51.5]],
  // Africa
  [[-17,21],[-17,15],[-15,11],[-12,7.5],[-8,4.5],[-2,5],[4,6],[9,4],[10,1],[13,-5],[12,-12],[15,-27],[18,-34.5],[22,-34],[27,-33.5],[32,-29],[35,-24],[35.5,-20],[40,-16],[40.5,-11],[39,-5],[41,-1],[44,2],[51,11.5],[44,10.5],[43,12],[38,18],[36,22],[34,28],[32,31],[29,31],[25,32],[20,31],[20,32.5],[15,32],[11,33.5],[10,37],[3,37],[-2,35],[-6,36],[-9,32],[-10,28],[-13,27.5],[-16,24]],
  [[44,-25],[47,-25],[50,-15],[49,-12],[47,-14],[44,-17],[43,-22]],
  // Eurasia
  [[-9,43],[-9,37],[-6,36.5],[-2,36.8],[0,38.5],[3,42],[3,43.3],[6,43],[9,44.3],[12,42],[15.5,38],[16.5,39],[17,40.5],[18.5,40],[16,42],[13.5,45.5],[15,45],[19,42],[20,40],[23,37],[23,40.5],[26,41],[29,41],[27,40],[26.5,38],[28,36.7],[36,36.5],[36,34],[35,32],[34.5,31],[35,29.5],[38,24],[43,13],[45,12.8],[52,16],[57,19],[59.5,22.5],[56.5,24.5],[56,26.5],[51.5,24.5],[50,26.5],[48,29.5],[50,30],[54,27],[57,25.5],[61,25],[66.5,25.3],[68,23.5],[70,21],[72.8,19],[74,14],[76.5,8.3],[78,8.5],[80,10.5],[80,15.5],[82,17],[87,21.5],[90,22],[92,21.5],[94,18],[94.5,16],[97.5,16.5],[98.5,13],[98.5,8],[100.5,3.5],[103.5,1.3],[104,1.8],[103,5.5],[100.5,7],[100,13.5],[102.5,12],[105,8.8],[106.8,10.5],[109,11.5],[109,15],[106,19],[107.5,21.5],[111,21.5],[116,22.8],[120,26],[122,30],[121,32],[120,35],[122.5,37],[119,37.2],[118,39],[121.5,40.8],[121.5,39],[125,40],[126.5,37.5],[126.5,34.5],[129.5,35.2],[129.5,37],[128,39],[129.8,41],[132,43],[135.5,43.7],[140.5,48.5],[141,52],[137,54],[140.5,58],[149,59.5],[155,59.5],[156,57],[156.5,51],[158.5,53],[162,56.5],[163,60],[170,60],[178,62.5],[180,65],[180,68.8],[170,70],[160,70],[150,71.5],[140,72.5],[130,71],[120,73],[113,74],[105,77.5],[100,76],[88,75.5],[80,72.5],[73,68],[69,73],[65,69],[60,69],[55,68],[45,68],[42,66.5],[35,66],[40,64.5],[36,64],[32,67],[41,67.5],[33,69.5],[25,71],[16,69],[12,66],[5,62],[5.5,58.5],[8,58],[10.5,59.5],[12,58],[12.8,56],[14.5,56],[16.5,57],[18.5,60],[17.5,62.5],[21,64.5],[25,65.8],[22.5,63],[21.5,61],[23,60],[28,60.5],[24,59.4],[21.5,57.5],[21,55.5],[14,54],[9,54],[8.5,53.5],[5,53.3],[3.5,51.5],[1.6,50.9],[-1.5,49.7],[-4.7,48.5],[-1.2,46],[-1.8,43.4]],
  // Black Sea and Caspian (holes, filled even-odd)
  [[28,41],[28,44],[30,46],[33,46],[35,45.3],[38,47],[39.5,44],[41.5,41.5],[36,41.5],[31,41]],
  [[47,45],[49,46.5],[53,46.8],[53,42],[54,38],[51,36.8],[49,38],[50,40.5],[47.5,42.5]],
  // Sri Lanka, Japan
  [[79.8,6],[80,9.6],[81.8,7.5],[81,6]],
  [[130,31],[131.5,34],[135,35],[140,35],[141,38],[142,40],[141.5,41.4],[140,40.5],[139.7,38],[137,37],[133.5,35.5],[130.8,34.3]],
  [[140,42],[141.5,45.4],[145.5,43.3],[143,42]],
  // South-East Asia
  [[120,18.5],[122.3,18.3],[122,14],[124,12.5],[120.5,14.5]],
  [[122,7],[126.5,7.5],[126,9.5],[123,8.5]],
  [[109,1.5],[110,-3],[114,-4],[116.5,-3.5],[118,1],[119,5],[117,7],[115.5,5],[113,3],[111,2]],
  [[95.3,5.5],[98,4],[104,-2],[106,-5.8],[104.5,-5.8],[101,-2.5],[97,2]],
  [[105.2,-6.8],[108,-6.3],[112,-6.8],[114.5,-7.8],[110,-8.2],[106,-7.5]],
  [[119.5,-5.5],[120,0.8],[124.5,1.3],[121,-1],[121.5,-4.5]],
  [[131,-1],[135,-3.5],[138,-1.5],[141,-2.6],[146,-5.5],[150.5,-10.5],[147,-10],[143,-9],[140,-8],[138,-8.3],[137.5,-5],[133,-4],[132,-2.5]],
  // Australia, Tasmania, New Zealand
  [[114,-22],[114.5,-26],[115,-34],[118,-35],[123,-34],[126,-32.5],[131,-31.5],[135,-34.8],[138,-35.6],[138,-33],[139.5,-36],[143.5,-38.8],[146.5,-39],[150,-37.5],[151.5,-33],[153.5,-28],[153,-25],[149,-21],[146,-19],[145.3,-15],[143.5,-14],[142.5,-10.7],[141.5,-13.5],[141.5,-17],[139.5,-17.4],[136,-15],[137,-12],[132.5,-11.5],[130,-13],[129.5,-15],[126.5,-14],[122,-17.5],[121,-19.5],[117,-20.7]],
  [[145,-40.8],[148.3,-41],[147.8,-43.2],[146,-43.5]],
  [[172.7,-34.5],[174.5,-36.5],[178.5,-37.6],[177,-39.3],[175,-41.5],[173.8,-39.2]],
  [[172.7,-40.5],[174.3,-41.7],[172.7,-43.5],[171,-44.5],[169,-46.6],[166.5,-46],[168,-44],[171.5,-41.5]],
];

export const HUB: LL = [75.9, 22.7]; // Indore
export const CITIES: LL[] = [
  [-0.1, 51.5], [13.4, 52.5], [2.3, 48.9], [-74, 40.7], [-122.4, 37.8], [-79.4, 43.7], [-99.1, 19.4],
  [-46.6, -23.5], [3.4, 6.5], [36.8, -1.3], [55.3, 25.2], [139.7, 35.7], [103.8, 1.35], [151.2, -33.9], [126.9, 37.5],
];

const LAT_N = 80, LAT_S = -58, SPAN = LAT_N - LAT_S;

export function ParticleWorld({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true;
    let mx = 0, my = 0, tx = 0, ty = 0;
    let layer: HTMLCanvasElement | null = null;
    let mapX = 0, mapY = 0, mapW = 0, mapH = 0;
    let sparks: { x: number; y: number; ph: number; sp: number }[] = [];

    const P = ([lon, lat]: LL) => ({ x: mapX + ((lon + 180) / 360) * mapW, y: mapY + ((LAT_N - lat) / SPAN) * mapH });

    const landPath = () => {
      const p = new Path2D();
      LAND.forEach((poly) => {
        poly.forEach((ll, i) => {
          const q = P(ll);
          if (i) p.lineTo(q.x, q.y);
          else p.moveTo(q.x, q.y);
        });
        p.closePath();
      });
      return p;
    };

    // Static layer: dot-matrix land plus a glowing coastline, redrawn on resize.
    const buildLayer = (dpr: number) => {
      mapW = Math.min(w * 0.96, h * 0.92 * (360 / SPAN));
      mapH = mapW * (SPAN / 360);
      mapX = (w - mapW) / 2;
      mapY = (h - mapH) / 2;
      const c = document.createElement("canvas");
      c.width = w * dpr;
      c.height = h * dpr;
      const g = c.getContext("2d")!;
      g.scale(dpr, dpr);
      const land = landPath();
      g.save();
      g.clip(land, "evenodd");
      const fill = g.createLinearGradient(0, mapY, 0, mapY + mapH);
      fill.addColorStop(0, "rgba(40,120,230,0.28)");
      fill.addColorStop(1, "rgba(20,80,200,0.18)");
      g.fillStyle = fill;
      g.fillRect(0, 0, w, h);
      const step = Math.max(3, mapW / 260);
      sparks = [];
      for (let y = mapY; y < mapY + mapH; y += step) {
        for (let x = mapX; x < mapX + mapW; x += step) {
          if (!g.isPointInPath(land, x * dpr, y * dpr, "evenodd")) continue;
          const n = Math.sin(x * 0.11) * Math.cos(y * 0.13) * 0.5 + 0.5;
          g.fillStyle = `rgba(120,200,255,${0.25 + n * 0.45})`;
          g.fillRect(x, y, step * 0.42, step * 0.42);
          if (Math.random() < 0.035) sparks.push({ x, y, ph: Math.random() * 6.28, sp: 0.8 + Math.random() * 2 });
        }
      }
      g.restore();
      g.shadowColor = "rgba(90,190,255,0.9)";
      g.shadowBlur = 8;
      g.strokeStyle = "rgba(150,220,255,0.85)";
      g.lineWidth = 1.1;
      g.lineJoin = "round";
      g.stroke(land);
      layer = c;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildLayer(dpr);
    };

    const arcs = CITIES.map((c, i) => ({ to: c, t: i / CITIES.length, v: 0.18 + (i % 4) * 0.04 }));
    const streaks = Array.from({ length: 14 }, (_, i) => ({
      x: Math.random(), y: Math.random(), a: -0.9 + (i % 5) * 0.08, len: 0.04 + Math.random() * 0.05, t: Math.random(), v: 0.08 + Math.random() * 0.1,
    }));

    const draw = (ms: number) => {
      const t = ms / 1000;
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;

      ctx.globalCompositeOperation = "source-over";
      const bg = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h / 2, Math.max(w, h) * 0.75);
      bg.addColorStop(0, "#0a2f73");
      bg.addColorStop(0.6, "#051a45");
      bg.addColorStop(1, "#020a1f");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // map layer with a slight parallax shift
      const px = mx * 6, py = my * 4;
      if (layer) ctx.drawImage(layer, px, py, w, h);
      ctx.globalCompositeOperation = "lighter";

      // twinkling land particles
      sparks.forEach((s) => {
        const a = reduce ? 0.5 : Math.max(0, Math.sin(t * s.sp + s.ph));
        ctx.fillStyle = `rgba(200,240,255,${a * 0.9})`;
        ctx.fillRect(s.x + px - 0.5, s.y + py - 0.5, 2, 2);
      });

      // shooting light streaks, like data in transit
      streaks.forEach((s) => {
        const f = reduce ? s.t : (s.t + t * s.v) % 1;
        const L = s.len * w;
        const x = (s.x + f * 0.3) * w, y = (s.y - f * 0.2) * h;
        const dx = Math.cos(s.a) * L, dy = Math.sin(s.a) * L;
        const g = ctx.createLinearGradient(x, y, x + dx, y + dy);
        const fade = Math.sin(f * Math.PI);
        g.addColorStop(0, "rgba(80,200,255,0)");
        g.addColorStop(1, `rgba(150,230,255,${0.7 * fade})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + dx, y + dy);
        ctx.stroke();
      });

      // arcs rise off the map (foreground layer moves further for depth)
      const ax = mx * 14, ay = my * 9;
      const hub = P(HUB);
      hub.x += ax;
      hub.y += ay;
      arcs.forEach((a) => {
        const e = P(a.to);
        e.x += ax;
        e.y += ay;
        const d = Math.hypot(e.x - hub.x, e.y - hub.y);
        const cx = (hub.x + e.x) / 2, cy = (hub.y + e.y) / 2 - d * 0.35;
        ctx.strokeStyle = "rgba(110,205,255,0.55)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(hub.x, hub.y);
        ctx.quadraticCurveTo(cx, cy, e.x, e.y);
        ctx.stroke();
        const f = reduce ? a.t : (a.t + t * a.v) % 1;
        const u = 1 - f;
        const qx = u * u * hub.x + 2 * u * f * cx + f * f * e.x;
        const qy = u * u * hub.y + 2 * u * f * cy + f * f * e.y;
        const g = ctx.createRadialGradient(qx, qy, 0, qx, qy, 9);
        g.addColorStop(0, "rgba(220,248,255,1)");
        g.addColorStop(1, "rgba(60,160,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(qx - 9, qy - 9, 18, 18);
        // landing ripple
        const rp = reduce ? 0.4 : (t * 0.6 + a.t) % 1;
        ctx.strokeStyle = `rgba(140,215,255,${0.7 * (1 - rp)})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, 2 + rp * 9, 0, 6.28);
        ctx.stroke();
        ctx.fillStyle = "rgba(190,235,255,0.95)";
        ctx.beginPath();
        ctx.arc(e.x, e.y, 1.8, 0, 6.28);
        ctx.fill();
      });

      // hub beacon
      const pulse = reduce ? 0.5 : (t * 0.8) % 1;
      const hg = ctx.createRadialGradient(hub.x, hub.y, 0, hub.x, hub.y, 22);
      hg.addColorStop(0, "rgba(230,250,255,1)");
      hg.addColorStop(0.25, "rgba(90,190,255,0.7)");
      hg.addColorStop(1, "rgba(40,130,255,0)");
      ctx.fillStyle = hg;
      ctx.fillRect(hub.x - 22, hub.y - 22, 44, 44);
      ctx.strokeStyle = `rgba(160,225,255,${0.8 * (1 - pulse)})`;
      ctx.beginPath();
      ctx.arc(hub.x, hub.y, 4 + pulse * 18, 0, 6.28);
      ctx.stroke();
    };

    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - b.top) / b.height) * 2 - 1));
    };
    const onLeave = () => ((tx = 0), (ty = 0));
    const host = canvas.parentElement ?? canvas;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    const loop = (ms: number) => {
      if (visible) draw(ms);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
