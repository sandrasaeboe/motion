import React, { useRef, useCallback } from 'react';
import { useSpring2D, useSpringValue } from '../hooks/useSpring';

export default function SpringButton({ label='Button', config, variant='primary', size='md' }) {
  const ref = useRef(null);
  const [pos, setPos, resetPos] = useSpring2D(config);
  const [scale, setScale] = useSpringValue(1, config);
  const [depth, setDepth] = useSpringValue(0, config);

  const onMove = useCallback((e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({ x:(e.clientX-r.left-r.width/2)*0.3, y:(e.clientY-r.top-r.height/2)*0.3 });
    setScale(1.04);
  }, [setPos, setScale]);
  const onLeave = useCallback(() => { resetPos(); setScale(1); setDepth(0); }, [resetPos,setScale,setDepth]);
  const onDown  = useCallback(() => { setScale(0.95); setDepth(2); }, [setScale,setDepth]);
  const onUp    = useCallback(() => { setScale(1.04); setDepth(0); }, [setScale,setDepth]);

  const pad = size==='sm'?'8px 16px':size==='lg'?'16px 32px':'11px 22px';
  const fs  = size==='sm'?11:size==='lg'?14:12;

  const v = {
    primary:   { bg:'#fff', color:'#080808', border:'none' },
    secondary: { bg:'rgba(255,255,255,0.06)', color:'#fff', border:'1px solid rgba(255,255,255,0.12)' },
    ghost:     { bg:'transparent', color:'rgba(255,255,255,0.5)', border:'1px solid rgba(255,255,255,0.1)' },
    danger:    { bg:'rgba(255,80,80,0.12)', color:'#ff6b6b', border:'1px solid rgba(255,80,80,0.25)' },
  }[variant]||{};

  return (
    <div ref={ref} data-hover onMouseMove={onMove} onMouseLeave={onLeave} onMouseDown={onDown} onMouseUp={onUp}
      style={{ display:'inline-flex', transform:`translate(${pos.x}px,${pos.y}px) scale(${scale}) translateY(${depth}px)`, willChange:'transform' }}>
      <button style={{ padding:pad, background:v.bg, color:v.color, border:v.border, fontSize:fs, fontWeight:500, letterSpacing:'0.01em', fontFamily:'Inter,sans-serif', borderRadius:8, lineHeight:1 }}>
        {label}
      </button>
    </div>
  );
}
