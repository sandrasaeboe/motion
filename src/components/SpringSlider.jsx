import React, { useRef, useState, useCallback, useEffect } from 'react';
import { useSpringValue } from '../hooks/useSpring';

export default function SpringSlider({ label='Value', min=0, max=100, initial=50, config }) {
  const trackRef = useRef(null);
  const wrapRef  = useRef(null);
  const dragging = useRef(false);
  const [value, setValue] = useState(initial);
  const [thumbX, setThumbX] = useSpringValue((initial-min)/(max-min), config);
  const [scaleY, setScaleY] = useSpringValue(1, config);
  const [bulge,  setBulge]  = useSpringValue(1, config);
  const pct = (value-min)/(max-min);

  const getW = () => trackRef.current ? trackRef.current.getBoundingClientRect().width : 400;

  const getVal = useCallback((e) => {
    if (!trackRef.current) return value;
    const r = trackRef.current.getBoundingClientRect();
    return Math.round(min + Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*(max-min));
  }, [min,max,value]);

  const onDown = useCallback((e) => {
    dragging.current=true; const v=getVal(e);
    setValue(v); setThumbX((v-min)/(max-min)); setScaleY(1.5); setBulge(0.7); e.preventDefault();
  }, [getVal,setThumbX,setScaleY,setBulge,min,max]);

  const onMove = useCallback((e) => {
    if (!dragging.current) return;
    const v=getVal(e); setValue(v); setThumbX((v-min)/(max-min));
  }, [getVal,setThumbX,min,max]);

  const onUp = useCallback(() => { if (!dragging.current) return; dragging.current=false; setScaleY(1); setBulge(1); }, [setScaleY,setBulge]);

  useEffect(() => {
    window.addEventListener('mousemove',onMove); window.addEventListener('mouseup',onUp);
    return()=>{ window.removeEventListener('mousemove',onMove); window.removeEventListener('mouseup',onUp); };
  }, [onMove,onUp]);

  const W = 400;
  return (
    <div className="slider-el" style={{ userSelect:'none', width:'100%', maxWidth:400 }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:18, alignItems:'center' }}>
        <span style={{ fontFamily:'DM Mono,monospace', fontSize:13, color:'rgba(255,255,255,0.5)', letterSpacing:'0.06em' }}>{label}</span>
        <span style={{ fontFamily:'DM Mono,monospace', fontSize:13, color:'rgba(255,255,255,0.8)', fontWeight:400 }}>{value}</span>
      </div>
      <div ref={trackRef} data-hover onMouseDown={onDown} style={{ position:'relative', height:36, display:'flex', alignItems:'center' }}>
        <div style={{ position:'absolute', left:0, right:0, height:3, background:'rgba(255,255,255,0.1)', borderRadius:2 }}>
          <div style={{ position:'absolute',left:0,width:`${pct*100}%`,height:'100%',background:'rgba(255,255,255,0.7)',borderRadius:2 }} />
        </div>
        <div style={{ position:'absolute', left:`${thumbX*getW()}px`, transform:`translateX(-50%) scaleY(${scaleY}) scaleX(${bulge})`, width:22, height:22, borderRadius:'50%', background:'#fff', boxShadow:'0 2px 10px rgba(0,0,0,0.5)', willChange:'transform' }} />
      </div>
    </div>
  );
}