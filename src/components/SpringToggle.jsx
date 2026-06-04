import React, { useState } from 'react';
import { useSpringValue } from '../hooks/useSpring';

export default function SpringToggle({ label='Toggle', config }) {
  const [on, setOn] = useState(false);
  const [x, setX] = useSpringValue(0, config);
  const [sx, setSx] = useSpringValue(1, config);
  const toggle = () => { const n=!on; setOn(n); setX(n?20:0); setSx(0.75); setTimeout(()=>setSx(1),100); };
  return (
    <div style={{ display:'flex', alignItems:'center', gap:14 }}>
      <button data-hover onClick={toggle} style={{ width:44, height:24, borderRadius:12, padding:'3px', background:on?'rgba(255,255,255,0.9)':'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.12)', position:'relative', flexShrink:0, transition:'background .3s' }}>
        <div style={{ width:16, height:16, borderRadius:'50%', background:on?'#080808':'rgba(255,255,255,0.6)', transform:`translateX(${x}px) scaleX(${sx})`, willChange:'transform', transition:'background .3s' }} />
      </button>
      <span style={{ fontSize:14, color:'rgba(255, 255, 255, 0.66)', fontWeight:300 }}>{label}</span>
      <span style={{ fontFamily:'DM Mono,monospace', fontSize:14, color:on?'rgba(255,255,255,0.5)':'rgba(255,255,255,0.15)', letterSpacing:'0.1em', transition:'color .3s' }}>{on?'on':'off'}</span>
    </div>
  );
}
