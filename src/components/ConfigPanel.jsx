import React from 'react';
import { PRESETS } from '../hooks/useSpring';

export default function ConfigPanel({ config, onChange }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:28 }}>
      <div>
        <p style={{ fontFamily:'DM Mono,monospace', fontSize:9, letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.25)', marginBottom:12 }}>Preset</p>
        <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
          {Object.entries(PRESETS).map(([key,preset]) => {
            const active = config.stiffness===preset.stiffness && config.damping===preset.damping;
            return (
              <button key={key} data-hover onClick={()=>onChange(preset)} style={{ fontFamily:'DM Mono,monospace', fontSize:10, letterSpacing:'0.08em', padding:'5px 12px', borderRadius:6, border:`1px solid ${active?'rgba(255,255,255,0.3)':'rgba(255,255,255,0.08)'}`, color:active?'#fff':'rgba(255,255,255,0.35)', background:active?'rgba(255,255,255,0.08)':'transparent', transition:'all .2s' }}>
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
      <Knob label="Stiffness" value={config.stiffness} min={50}  max={600} step={10} onChange={v=>onChange({...config,stiffness:v})} />
      <Knob label="Damping"   value={config.damping}   min={5}   max={60}  step={1}  onChange={v=>onChange({...config,damping:v})} />
      <Knob label="Mass"      value={config.mass||1}   min={0.5} max={5}   step={0.5} onChange={v=>onChange({...config,mass:v})} />
      <div style={{ padding:'16px', background:'rgba(255,255,255,0.03)', borderRadius:8, border:'1px solid rgba(255,255,255,0.06)', fontFamily:'DM Mono,monospace', fontSize:11, lineHeight:2 }}>
        <div><span style={{ color:'rgba(255,255,255,0.3)' }}>stiffness</span><span style={{ color:'rgba(255,255,255,0.15)' }}> : </span><span style={{ color:'rgba(255,255,255,0.7)' }}>{config.stiffness}</span></div>
        <div><span style={{ color:'rgba(255,255,255,0.3)' }}>damping</span><span style={{ color:'rgba(255,255,255,0.15)' }}>   : </span><span style={{ color:'rgba(255,255,255,0.7)' }}>{config.damping}</span></div>
        <div><span style={{ color:'rgba(255,255,255,0.3)' }}>mass</span><span style={{ color:'rgba(255,255,255,0.15)' }}>      : </span><span style={{ color:'rgba(255,255,255,0.7)' }}>{config.mass||1}</span></div>
      </div>
    </div>
  );
}

function Knob({ label, value, min, max, step, onChange }) {
  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
        <span style={{ fontFamily:'DM Mono,monospace', fontSize:11, color:'rgba(255,255,255,0.35)', letterSpacing:'0.06em' }}>{label}</span>
        <span style={{ fontFamily:'DM Mono,monospace', fontSize:11, color:'rgba(255,255,255,0.6)' }}>{value}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))} style={{ width:'100%', accentColor:'rgba(255,255,255,0.6)', height:2 }} />
    </div>
  );
}
