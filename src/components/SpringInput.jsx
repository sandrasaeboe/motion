import React, { useState } from 'react';
import { useSpringValue } from '../hooks/useSpring';

export default function SpringInput({ label='Label', placeholder='', config, type='text' }) {
  const [focused, setFocused] = useState(false);
  const [value,   setValue]   = useState('');
  const [labelY,  setLabelY]  = useSpringValue(0, config);
  const [labelS,  setLabelS]  = useSpringValue(1, config);
  const active = focused || value.length > 0;

  const onFocus = () => { setFocused(true); setLabelY(-18); setLabelS(0.78); };
  const onBlur  = () => { setFocused(false); if (!value) { setLabelY(0); setLabelS(1); } };

  return (
    <div style={{ position:'relative', width:280 }}>
      <span style={{ position:'absolute', left:14, top:active?10:18, fontFamily:'DM Mono,monospace', fontSize:active?9:13, letterSpacing:active?'0.12em':'0.04em', color:focused?'rgba(255,255,255,0.5)':'rgba(255,255,255,0.25)', transform:`translateY(${labelY}px) scale(${labelS})`, transformOrigin:'left center', willChange:'transform', pointerEvents:'none', zIndex:1, transition:'color .2s, top .2s, font-size .2s, letter-spacing .2s', textTransform:active?'uppercase':'none' }}>
        {label}
      </span>
      <input value={value} onChange={e=>setValue(e.target.value)} onFocus={onFocus} onBlur={onBlur} type={type}
        style={{ width:'100%', background:'rgba(255,255,255,0.04)', border:`1px solid ${focused?'rgba(255,255,255,0.2)':'rgba(255,255,255,0.07)'}`, borderRadius:10, color:'#fff', fontSize:13, fontFamily:'Inter,sans-serif', fontWeight:300, padding:active?'24px 14px 8px':'16px 14px', outline:'none', transition:'border-color .2s, padding .2s' }} />
    </div>
  );
}
