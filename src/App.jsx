import React, { useState, useEffect, useRef } from 'react';
import './index.css';
import Cursor from './components/Cursor';
import SpringButton from './components/SpringButton';
import SpringCard from './components/SpringCard';
import SpringSlider from './components/SpringSlider';
import SpringToggle from './components/SpringToggle';
import SpringModal from './components/SpringModal';
import SpringInput from './components/SpringInput';
import ConfigPanel from './components/ConfigPanel';
import { PRESETS } from './hooks/useSpring';

// Animated orb — the one visual statement, like the NeuroAstro reference
function Orb() {
  return (
    <div style={{ position:'relative', width:320, height:320, flexShrink:0 }}>
      {/* Outer glow */}
      <div style={{ position:'absolute', inset:-40, borderRadius:'50%', background:'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)', animation:'orb 6s ease-in-out infinite' }} />
      {/* Ring */}
      <div style={{ position:'absolute', inset:0, borderRadius:'50%', border:'1px solid rgba(255,255,255,0.06)', animation:'orbRing 20s linear infinite' }}>
        <div style={{ position:'absolute', top:-4, left:'50%', width:8, height:8, borderRadius:'50%', background:'rgba(255,255,255,0.4)', transform:'translateX(-50%)', boxShadow:'0 0 12px rgba(255,255,255,0.6)' }} />
      </div>
      {/* Inner ring */}
      <div style={{ position:'absolute', inset:32, borderRadius:'50%', border:'1px solid rgba(255,255,255,0.04)', animation:'orbRing 14s linear infinite reverse' }}>
        <div style={{ position:'absolute', bottom:-4, left:'50%', width:6, height:6, borderRadius:'50%', background:'rgba(255,255,255,0.25)', transform:'translateX(-50%)', boxShadow:'0 0 8px rgba(255,255,255,0.4)' }} />
      </div>
      {/* Core */}
      <div style={{ position:'absolute', inset:60, borderRadius:'50%', background:'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 50%, transparent 100%)', border:'1px solid rgba(255,255,255,0.08)', backdropFilter:'blur(2px)', animation:'orb 6s ease-in-out infinite', boxShadow:'inset 0 0 40px rgba(255,255,255,0.03), 0 0 40px rgba(255,255,255,0.04)' }} />
      {/* Centre label */}
      <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <span style={{ fontFamily:'DM Mono,monospace', fontSize:13, letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.3)', textAlign:'center', lineHeight:1.8 }}>SS</span>
      </div>
    </div>
  );
}

// TypeScript block — clean, minimal, no chrome
function TypeBlock({ lines }) {
  return (
    <div style={{ fontFamily:'DM Mono,monospace', fontSize:14, lineHeight:2, color:'rgba(255,255,255,0.25)' }}>
      <div style={{ fontSize:11, letterSpacing:'0.16em', textTransform:'uppercase', color:'rgba(255, 255, 255, 0.33)', marginBottom:14 }}>Props</div>
      {lines.map((l, i) => {
        if (l.t === 'interface' || l.t === '}') return (
          <div key={i} style={{ color:'rgba(255,255,255,0.15)' }}>{l.t}{l.v}</div>
        );
        const [prop, ...rest] = (l.t + l.v).trim().split(':');
        return (
          <div key={i} style={{ paddingLeft:0, display:'flex', gap:0 }}>
            <span style={{ color:'rgba(255,255,255,0.5)' }}>{prop}</span>
            <span style={{ color:'rgba(255,255,255,0.18)' }}>:</span>
            <span style={{ color:'rgba(255,255,255,0.3)', marginLeft:6 }}>{rest.join(':').trim()}</span>
          </div>
        );
      })}
    </div>
  );
}

// Section — index aligned left, demo + types side by side
function Section({ index, name, desc, demo, types, id }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); o.disconnect(); } }, { threshold:0.08 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className="section-inner" style={{ padding:'120px 0', borderTop:'1px solid rgba(255,255,255,0.06)', opacity:visible?1:0, transform:visible?'none':'translateY(32px)', transition:'opacity .8s cubic-bezier(0.16,1,0.3,1), transform .8s cubic-bezier(0.16,1,0.3,1)' }}>
      <div className="section-wrap" style={{ maxWidth:1100, margin:'0 auto', padding:'0 48px' }}>

        <div className="section-header" style={{ display:'grid', gridTemplateColumns:'64px 1fr', gap:'0 24px', marginBottom:64 }}>
          <span style={{ fontFamily:'DM Mono,monospace', fontSize:13, color:'rgba(255,255,255,0.2)', letterSpacing:'0.1em', paddingTop:8 }}>{index}</span>
          <div>
            <h2 style={{ fontSize:'clamp(40px,7vw,80px)', fontWeight:700, letterSpacing:'-0.04em', color:'#fff', lineHeight:1, marginBottom:20 }}>{name}</h2>
            <p style={{ fontSize:17, color:'rgba(255,255,255,0.55)', lineHeight:1.8, fontWeight:300, maxWidth:480 }}>{desc}</p>
          </div>
        </div>

        <div className="section-body" style={{ display:'grid', gridTemplateColumns:'64px 1fr 200px', gap:'0 48px', alignItems:'start' }}>
          <div className="section-spacer" />
          <div style={{ display:'flex', alignItems:'center', justifyContent:'flex-start' }}>
            {demo}
          </div>
          <div className="section-types" style={{ paddingTop:8 }}>
            <TypeBlock lines={types} />
          </div>
        </div>

      </div>
    </section>
  );
}

export default function App() {
  const [config, setConfig] = useState(PRESETS.default);
  const [cfgOpen, setCfgOpen] = useState(false);

  return (
    <>
      <Cursor />

      {/* Nav */}
      <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:100, height:56, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 24px', background:'rgba(8,8,8,0.9)', borderBottom:'1px solid rgba(255,255,255,0.05)', backdropFilter:'blur(20px)' }}>
        <span style={{ fontSize:15, fontWeight:600, letterSpacing:'-0.02em', color:'#fff' }}>
          MOTION<sup style={{ fontSize:13, color:'rgba(255, 255, 255, 0.6)', marginLeft:2, verticalAlign:'super' }}>©</sup>
        </span>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <button className="nav-config-btn" data-hover onClick={()=>setCfgOpen(!cfgOpen)} style={{ fontFamily:'DM Mono,monospace', fontSize:11, letterSpacing:'0.12em', textTransform:'uppercase', padding:'6px 14px', borderRadius:6, border:`1px solid ${cfgOpen?'rgba(255, 255, 255, 0.45)':'rgba(255, 255, 255, 0.37)'}`, color:cfgOpen?'#fff':'rgba(255, 255, 255, 0.45)', background:cfgOpen?'rgba(255,255,255,0.06)':'transparent', transition:'all .2s' }}>
            Config
          </button>
          <a href="https://portfolio-sandrasaeboe.vercel.app" style={{ fontFamily:'DM Mono,monospace', fontSize:11, letterSpacing:'0.12em', textTransform:'uppercase', padding:'6px 14px', borderRadius:6, border:'1px solid rgba(255,255,255,0.08)', color:'rgba(255,255,255,0.3)', transition:'all .2s' }}
            onMouseEnter={e=>{e.currentTarget.style.color='rgb(255, 255, 255)';e.currentTarget.style.borderColor='rgba(255, 255, 255, 0.34)'}}
            onMouseLeave={e=>{e.currentTarget.style.color='rgba(255, 255, 255, 0.72)';e.currentTarget.style.borderColor='rgba(255, 255, 255, 0.24)'}}>
            Portfolio
          </a>
        </div>
      </nav>

      {/* Config drawer */}
      {cfgOpen && (
        <div className="cfg-drawer" style={{ position:'fixed', top:56, right:0, bottom:0, width:260, zIndex:90, background:'#0e0e0e', borderLeft:'1px solid rgba(255,255,255,0.06)', padding:'32px 24px', overflowY:'auto' }}>
          <p style={{ fontFamily:'DM Mono,monospace', fontSize:10, letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.25)', marginBottom:8 }}>Spring Config</p>
          <p style={{ fontSize:12, color:'rgba(255,255,255,0.3)', lineHeight:1.7, marginBottom:28, fontWeight:300 }}>All components update in real time.</p>
          <ConfigPanel config={config} onChange={setConfig} />
        </div>
      )}

      <main style={{ paddingTop:56, paddingRight:cfgOpen?260:0, transition:'padding-right .4s cubic-bezier(0.16,1,0.3,1)' }}>

        {/* ── Hero ── */}
        <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', justifyContent:'center', padding:'0 24px', maxWidth:960, margin:'0 auto', gap:80 }}>
          <div className="hero-inner" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:48, flexWrap:'wrap' }}>
            <div className="hero-text" style={{ maxWidth:460, animation:'fadeUp .8s cubic-bezier(0.16,1,0.3,1) both' }}>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:40, flexWrap:'wrap' }}>
                <span style={{ fontFamily:'DM Mono,monospace', fontSize:9, letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.25)' }}>Component Library</span>
                <span style={{ display:'inline-block', width:20, height:1, background:'rgba(255,255,255,0.15)' }} />
                <span style={{ fontFamily:'DM Mono,monospace', fontSize:9, letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255, 255, 255, 0.25)' }}>Sandra Sæbø 2026</span>
              </div>

              <h1 style={{ fontSize:'clamp(52px,11vw,140px)', fontWeight:700, letterSpacing:'-0.05em', lineHeight:0.85, color:'#fff', marginBottom:32, whiteSpace:'nowrap' }}>
                UI THAT<br/>
                <span style={{ color:'rgba(255,255,255,0.25)' }}>MOVES.</span>
              </h1>

              <p style={{ fontSize:17, color:'rgba(255,255,255,0.55)', lineHeight:1.8, fontWeight:300, marginBottom:40 }}>
                Interactive components with inertia. 
              </p>
            </div>

            <div className="hero-orb" style={{ animation:'fadeUp .8s .2s cubic-bezier(0.16,1,0.3,1) both' }}>
              <Orb />
            </div>
          </div>
        </div>

        {/* ── Component sections ── */}
        <Section id="button" index="01" name="Button"
          desc="Magnetic pull toward cursor. Physically presses on click. Four variants — each with its own visual weight."
          demo={
            <div className="buttons-wrap" style={{ display:'flex', gap:16, flexWrap:'wrap', alignItems:'center' }}>
              <SpringButton label="Primary"     config={config} variant="primary"   size="lg" />
              <SpringButton label="Secondary"   config={config} variant="secondary" size="lg" />
              <SpringButton label="Ghost"       config={config} variant="ghost"     size="lg" />
              <SpringButton label="Highlighted" config={config} variant="danger"    size="lg" />
            </div>
          }
          types={[
            { t:'variant',  v:': "primary" | "secondary"' },
            { t:'',         v:'  | "ghost" | "highlighted"' },
            { t:'size',     v:': "sm" | "md" | "lg"' },
            { t:'label',    v:': string' },
            { t:'config',   v:': SpringConfig' },
          ]}
        />

        <Section id="card" index="02" name="Card"
          desc="3D perspective tilt that follows your cursor. A glow spotlight tracks mouse position. Lifts off the surface as you approach."
          demo={
            <div className="cards-wrap" style={{ display:'flex', gap:20, flexWrap:'wrap' }}>
              <SpringCard title="Interaction" description="Every card reacts to your cursor in three dimensions. Hover to feel the pull." tag="UI" config={config} />
              <SpringCard title="Inertia" description="Release and the card settles back with real overshoot and oscillation." tag="Motion" config={config} />
            </div>
          }
          types={[
            { t:'title',       v:': string' },
            { t:'description', v:': string' },
            { t:'tag',         v:': string' },
            { t:'config',      v:': SpringConfig' },
          ]}
        />

        <Section id="slider" index="03" name="Slider"
          desc="Grab it and the thumb squishes. Drag and it elongates. Release and it snaps back with momentum."
          demo={
            <div className="sliders-wrap" style={{ display:'flex', flexDirection:'column', gap:40, width:'100%', maxWidth:420 }}>
              <SpringSlider label="Opacity" min={0}  max={100} initial={72}  config={config} />
              <SpringSlider label="Scale"   min={50} max={200} initial={100} config={config} />
              <SpringSlider label="Blur"    min={0}  max={24}  initial={8}   config={config} />
            </div>
          }
          types={[
            { t:'min',     v:': number' },
            { t:'max',     v:': number' },
            { t:'initial', v:': number' },
            { t:'label',   v:': string' },
            { t:'config',  v:': SpringConfig' },
          ]}
        />

        <Section id="toggle" index="04" name="Toggle"
          desc="The thumb compresses on press and snaps across with configurable spring behaviour."
          demo={
            <div className="toggles-wrap" style={{ display:'flex', flexDirection:'column', gap:28 }}>
              <SpringToggle label="Reduced motion" config={config} />
              <SpringToggle label="Dark mode"       config={config} />
              <SpringToggle label="Notifications"   config={config} />
              <SpringToggle label="Auto-save"       config={config} />
            </div>
          }
          types={[
            { t:'label',     v:': string' },
            { t:'defaultOn', v:'?: boolean' },
            { t:'config',    v:': SpringConfig' },
          ]}
        />

        <Section id="modal" index="05" name="Modal"
          desc="Enters from below with spring scale. Backdrop fades independently. Exits with spring compression."
          demo={<SpringModal config={config} />}
          types={[
            { t:'title',  v:'?: string' },
            { t:'config', v:': SpringConfig' },
          ]}
        />

        <Section id="input" index="06" name="Input"
          desc="Label floats up and shrinks on focus. The focus ring animates in using spring velocity — not a CSS transition."
          demo={
            <div style={{ display:'flex', flexDirection:'column', gap:28, width:'100%', maxWidth:320 }}>
              <SpringInput label="Full name"  placeholder="Sandra Sæbø"       config={config} />
              <SpringInput label="Email"      placeholder="sandra.saeboe@gmail.com" type="email"    config={config} />
              <SpringInput label="Password"   placeholder="••••••••"          type="password" config={config} />
            </div>
          }
          types={[
            { t:'label',       v:': string' },
            { t:'placeholder', v:'?: string' },
            { t:'type',        v:'?: string' },
            { t:'config',      v:': SpringConfig' },
          ]}
        />

        {/* Footer */}
        <div className="footer-wrap" style={{ borderTop:'1px solid rgba(255,255,255,0.06)', padding:'32px 48px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16, maxWidth:1100, margin:'0 auto' }}>
          <span style={{ fontFamily:'DM Mono,monospace', fontSize:10, color:'rgba(255,255,255,0.4)', letterSpacing:'0.08em' }}>Motion · Sandra Sæbø · 2026</span>
          <span style={{ fontFamily:'DM Mono,monospace', fontSize:10, color:'rgba(255,255,255,0.4)', letterSpacing:'0.08em' }}>React · Zero dependencies</span>
        </div>
      </main>
    </>
  );
}