import React, { useRef, useCallback } from 'react';
import { useSpring2D, useSpringValue } from '../hooks/useSpring';

export default function SpringCard({ title, description, tag, config }) {
  const ref = useRef(null);
  const [tilt, setTilt, resetTilt] = useSpring2D(config);
  const [lift, setLift] = useSpringValue(0, config);
  const [gx, setGx] = useSpringValue(50, {stiffness:80,damping:12});
  const [gy, setGy] = useSpringValue(50, {stiffness:80,damping:12});

  const onMove = useCallback((e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const nx = (e.clientX-r.left)/r.width, ny = (e.clientY-r.top)/r.height;
    setTilt({ x:(ny-0.5)*-10, y:(nx-0.5)*10 });
    setLift(8); setGx(nx*100); setGy(ny*100);
  }, [setTilt,setLift,setGx,setGy]);

  const onLeave = useCallback(() => { resetTilt(); setLift(0); setGx(50); setGy(50); }, [resetTilt,setLift,setGx,setGy]);

  return (
    <div ref={ref} data-hover onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ width:260, padding:'28px', background:'#111', border:'1px solid rgba(255,255,255,0.1)', borderRadius:16,
        transform:`perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${-lift}px)`,
        boxShadow:`0 ${4+lift}px ${24+lift*3}px rgba(0,0,0,0.6)`,
        willChange:'transform', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute',inset:0,borderRadius:16, background:`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.04) 0%, transparent 60%)`, pointerEvents:'none', opacity:lift>0?1:0, transition:'opacity .3s' }} />
      <div style={{ position:'relative',zIndex:1 }}>
        <div style={{ fontFamily:'DM Mono,monospace', fontSize:11, letterSpacing:'0.14em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:16, border:'1px solid rgba(255,255,255,0.12)', padding:'3px 8px', borderRadius:4, display:'inline-block' }}>{tag}</div>
        <h4 style={{ fontSize:18, fontWeight:600, color:'#fff', marginBottom:10, letterSpacing:'-0.02em' }}>{title}</h4>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.55)', lineHeight:1.7 }}>{description}</p>
      </div>
    </div>
  );
}
