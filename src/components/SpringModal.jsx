import React, { useState } from 'react';
import { useSpringValue } from '../hooks/useSpring';

export default function SpringModal({ config }) {
  const [open, setOpen] = useState(false);
  const [scale,   setScale]   = useSpringValue(0.92, config);
  const [opacity, setOpacity] = useSpringValue(0, {stiffness:250,damping:30});
  const [y,       setY]       = useSpringValue(16, config);

  const openModal  = () => { setOpen(true); setTimeout(()=>{ setScale(1); setOpacity(1); setY(0); },10); };
  const closeModal = () => { setScale(0.94); setOpacity(0); setY(10); setTimeout(()=>setOpen(false),280); };

  return (
    <>
      <button data-hover onClick={openModal} style={{ padding:'11px 22px', background:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.8)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, fontSize:12, fontWeight:400, fontFamily:'Inter,sans-serif', letterSpacing:'0.01em' }}>
        Open modal
      </button>
      {open && (
        <div onClick={closeModal} style={{ position:'fixed',inset:0,zIndex:200, background:`rgba(0,0,0,${opacity*0.85})`, display:'flex',alignItems:'center',justifyContent:'center' }}>
          <div onClick={e=>e.stopPropagation()} style={{ width:420, maxWidth:'90vw', padding:'32px', background:'#111', border:'1px solid rgba(255,255,255,0.1)', borderRadius:16, boxShadow:'0 32px 80px rgba(0,0,0,0.8)', transform:`scale(${scale}) translateY(${y}px)`, willChange:'transform' }}>
            <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20 }}>
              <h3 style={{ fontSize:16,fontWeight:600,color:'#fff',letterSpacing:'-0.02em' }}>Spring Modal</h3>
              <button data-hover onClick={closeModal} style={{ width:28,height:28,borderRadius:6,background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.08)',color:'rgba(255,255,255,0.4)',fontSize:16,display:'flex',alignItems:'center',justifyContent:'center' }}>×</button>
            </div>
            <p style={{ fontSize:13,color:'rgba(255,255,255,0.45)',lineHeight:1.8,marginBottom:28,fontWeight:300 }}>
              Enters and exits with spring physics. Scale, opacity and Y-position all driven by force simulation — stiffness and damping, no easing curves.
            </p>
            <div style={{ display:'flex',gap:10 }}>
              <button data-hover onClick={closeModal} style={{ padding:'10px 20px',background:'#fff',color:'#080808',border:'none',borderRadius:7,fontSize:12,fontWeight:500,fontFamily:'Inter,sans-serif' }}>Confirm</button>
              <button data-hover onClick={closeModal} style={{ padding:'10px 20px',background:'transparent',color:'rgba(255,255,255,0.4)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:7,fontSize:12,fontFamily:'Inter,sans-serif' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
