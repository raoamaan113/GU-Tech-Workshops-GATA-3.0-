"use client";
import { useEffect, useRef } from "react";

// Simplified land outlines used for the interactive globe illustration.
const land = [
  [[-168,65],[-140,70],[-120,58],[-95,72],[-60,55],[-52,47],[-80,25],[-97,16],[-112,28],[-124,42],[-150,58]],
  [[-81,12],[-65,10],[-49,-2],[-35,-8],[-48,-25],[-57,-39],[-70,-55],[-76,-30],[-81,-5]],
  [[-17,36],[4,37],[22,32],[34,30],[43,12],[51,10],[42,-13],[31,-29],[18,-35],[10,-20],[-3,5],[-17,15]],
  [[-10,36],[-9,56],[10,61],[20,70],[40,68],[60,72],[100,75],[140,64],[179,65],[160,50],[140,42],[130,34],[120,20],[105,5],[99,8],[90,22],[80,8],[72,22],[60,26],[48,30],[40,40],[28,41],[20,36],[10,44],[0,43]],
  [[112,-11],[130,-12],[145,-15],[153,-28],[143,-39],[125,-34],[114,-25]],
  [[-52,60],[-42,60],[-20,75],[-42,83],[-62,76]],
];
function contains(x: number, y: number, polygon: number[][]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i], [xj, yj] = polygon[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const radians = Math.PI / 180;
const dots: [number, number][] = [];
for (let lat = -58; lat < 83; lat += 2.2) {
  for (let lon = -179; lon < 180; lon += 2.2 / Math.max(.4, Math.cos(lat * radians))) {
    if (land.some(p => contains(lon, lat, p))) dots.push([lat, lon]);
  }
}
export function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const rotation = useRef(67);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function draw() {
      if (!el || !ctx) return;
      const size = el.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (el.width !== Math.round(size * dpr)) { el.width = Math.round(size * dpr); el.height = Math.round(size * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const c = size / 2, r = size * .435, tilt = 19 * radians;
      const project = (lat: number, lon: number) => {
        const a = lat * radians, b = (lon - rotation.current) * radians;
        const x = Math.cos(a) * Math.sin(b), y = Math.sin(a), z = Math.cos(a) * Math.cos(b);
        return [c + r * x, c - r * (y * Math.cos(tilt) - z * Math.sin(tilt)), y * Math.sin(tilt) + z * Math.cos(tilt)];
      };
      ctx.beginPath(); ctx.arc(c, c, r, 0, Math.PI * 2);
      const fill = ctx.createRadialGradient(c * .7, c * .65, 1, c, c, r);
      fill.addColorStop(0, "#172f23"); fill.addColorStop(1, "#09120f");
      ctx.fillStyle = fill; ctx.fill();
      function line(points: number[][]) {
        if (!ctx) return;
        ctx.beginPath(); let active = false;
        for (const [lat, lon] of points) {
          const [x,y,z] = project(lat,lon);
          if (z < 0) { active = false; continue; }
          if (!active) ctx.moveTo(x,y); else ctx.lineTo(x,y);
          active = true;
        }
        ctx.strokeStyle = "rgba(110,185,132,.20)"; ctx.lineWidth = .7; ctx.stroke();
      }
      for (let lat = -75; lat <= 75; lat += 15) line(Array.from({length: 181}, (_, i) => [lat, i * 2 - 180]));
      for (let lon = -180; lon < 180; lon += 15) line(Array.from({length: 91}, (_, i) => [i * 2 - 90, lon]));
      for (const [lat,lon] of dots) {
        const [x,y,z] = project(lat,lon);
        if (z < 0) continue;
        ctx.fillStyle = `rgba(141,231,157,${.25 + z * .65})`;
        ctx.beginPath(); ctx.arc(x,y,Math.max(.65,size * .0027) * (.65 + z * .35),0,Math.PI*2); ctx.fill();
      }
      const [px,py,pz] = project(24.86,67.01);
      if (pz > 0) {
        ctx.shadowColor = "#a8ff60"; ctx.shadowBlur = 15;
        ctx.fillStyle = "#c3ff83"; ctx.beginPath(); ctx.arc(px,py,3.5,0,Math.PI*2); ctx.fill();
        ctx.shadowBlur = 0; ctx.strokeStyle = "#a8ff60"; ctx.beginPath(); ctx.arc(px,py,8,0,Math.PI*2); ctx.stroke();
      }
      if (!reduce && !drag.current) rotation.current += .035;
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <div className="globe-art">
    <div className="globe-grid" aria-hidden="true"/>
    <div className="orbit orbit-one" aria-hidden="true"/><div className="orbit orbit-two" aria-hidden="true"/>
    <span className="orbit-dot" aria-hidden="true"/>
    <canvas ref={canvas} aria-label="Interactive globe. Use left and right arrow keys to rotate." tabIndex={0}
      onKeyDown={e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); rotation.current += e.key === "ArrowLeft" ? -15 : 15; } }}
      onPointerDown={e => { drag.current = { x: e.clientX, moved: false }; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={e => { if (drag.current) { rotation.current += (e.clientX - drag.current.x) * .4; drag.current.x = e.clientX; } }}
      onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}/>
  </div>;
}
