import React, { useEffect, useRef } from "react";

// A torus knot projected onto the canvas. Each ring follows the knot tangent.
export default function Orbital() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tau = Math.PI * 2;
    const center = t => [(1.5 + .55*Math.cos(3*t))*Math.cos(2*t), (1.5 + .55*Math.cos(3*t))*Math.sin(2*t), .8*Math.sin(3*t)];
    const rings = Array.from({length:128}, (_, i) => {
      const t = tau*i/128, c = center(t), next = center(t+.001);
      const d = next.map((v,j)=>v-c[j]), len = Math.hypot(...d);
      const [x,y,z] = d.map(v=>v/len), xy = Math.hypot(x,y);
      return Array.from({length:16}, (_, j) => {
        const a = .32*Math.cos(tau*j/16), b = .32*Math.sin(tau*j/16);
        return [c[0]-a*y/xy-b*x*z/xy,c[1]+a*x/xy-b*y*z/xy,c[2]+b*xy];
      });
    });
    let frame, visible = true;
    function draw(time) {
      const size = Math.max(1,Math.round(canvas.clientWidth*Math.min(window.devicePixelRatio,2)));
      if (canvas.width !== size) canvas.width = canvas.height = size;
      ctx.clearRect(0,0,size,size);
      const angle = .15 + (motion.matches ? 0 : time*.000055);
      const project = ([x,y,z]) => {
        const u=x*Math.cos(angle)-y*Math.sin(angle), v=x*Math.sin(angle)+y*Math.cos(angle);
        return [size*(.5+.19*u),size*(.5+.19*(v*.62-z*.78)),v*.78+z*.62];
      };
      const mesh = rings.map(r=>r.map(project));
      ctx.lineWidth=size/720;
      mesh.forEach((r,i)=>r.forEach(([x,y,z],j)=>{
        const end=r[(j+1)%r.length], side=mesh[(i+1)%mesh.length][j];
        ctx.strokeStyle='rgba(157,204,255,'+Math.max(.12,.5+.2*z)+')';
        ctx.beginPath();ctx.moveTo(end[0],end[1]);ctx.lineTo(x,y);ctx.lineTo(side[0],side[1]);ctx.stroke();
      }));
      if (visible && !motion.matches) frame=requestAnimationFrame(draw);
    }
    function restart() { cancelAnimationFrame(frame); if (visible) draw(performance.now()); }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart();});
    observer.observe(canvas);
    motion.addEventListener("change",restart);
    window.addEventListener("resize",restart);
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();motion.removeEventListener("change",restart);window.removeEventListener("resize",restart);};
  }, []);
  return <canvas className="orbital" ref={ref} aria-hidden="true"/>;
}
