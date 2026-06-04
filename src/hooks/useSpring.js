import { useRef, useEffect, useCallback, useState } from 'react';

// ── Core spring simulation ─────────────────────────────────────
export function createSpring({ stiffness = 170, damping = 26, mass = 1 } = {}) {
  let position = 0;
  let velocity = 0;
  let target   = 0;

  return {
    setTarget(t) { target = t; },
    setPosition(p) { position = p; velocity = 0; },
    step(dt) {
      const springForce  = -stiffness * (position - target);
      const dampingForce = -damping * velocity;
      const acceleration = (springForce + dampingForce) / mass;
      velocity += acceleration * dt;
      position += velocity * dt;
      return position;
    },
    get value()    { return position; },
    get isSettled() { return Math.abs(position - target) < 0.001 && Math.abs(velocity) < 0.001; },
  };
}

// ── Presets ────────────────────────────────────────────────────
export const PRESETS = {
  gentle:  { stiffness: 100,  damping: 20,  mass: 1,   label: 'Gentle'  },
  default: { stiffness: 170,  damping: 26,  mass: 1,   label: 'Default' },
  snappy:  { stiffness: 300,  damping: 30,  mass: 1,   label: 'Snappy'  },
  bouncy:  { stiffness: 400,  damping: 14,  mass: 1,   label: 'Bouncy'  },
  slow:    { stiffness:  60,  damping: 18,  mass: 2,   label: 'Slow'    },
  heavy:   { stiffness: 200,  damping: 40,  mass: 3,   label: 'Heavy'   },
};

// ── useSpringValue — animates a single numeric value ──────────
export function useSpringValue(initial = 0, config = {}) {
  const spring   = useRef(createSpring(config));
  const raf      = useRef(null);
  const last     = useRef(performance.now());
  const [val, setVal] = useState(initial);
  const configRef = useRef(config);

  useEffect(() => {
    configRef.current = config;
    // Rebuild spring with new config
    const s = spring.current;
    const oldPos = s.value;
    spring.current = createSpring(config);
    spring.current.setPosition(oldPos);
    spring.current.setTarget(oldPos);
  }, [config.stiffness, config.damping, config.mass]);

  const animate = useCallback(() => {
    const now = performance.now();
    const dt  = Math.min((now - last.current) / 1000, 0.064);
    last.current = now;
    const v = spring.current.step(dt);
    setVal(v);
    if (!spring.current.isSettled) {
      raf.current = requestAnimationFrame(animate);
    }
  }, []);

  const set = useCallback((target) => {
    spring.current.setTarget(target);
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(animate);
  }, [animate]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return [val, set];
}

// ── useSpring2D — animates x,y values (for magnetic effects) ─
export function useSpring2D(config = {}) {
  const sx = useRef(createSpring(config));
  const sy = useRef(createSpring(config));
  const raf = useRef(null);
  const last = useRef(performance.now());
  const [pos, setPos] = useState({ x:0, y:0 });

  useEffect(() => {
    sx.current = createSpring(config);
    sy.current = createSpring(config);
  }, [config.stiffness, config.damping, config.mass]);

  const animate = useCallback(() => {
    const now = performance.now();
    const dt  = Math.min((now - last.current) / 1000, 0.064);
    last.current = now;
    const x = sx.current.step(dt);
    const y = sy.current.step(dt);
    setPos({ x, y });
    if (!sx.current.isSettled || !sy.current.isSettled) {
      raf.current = requestAnimationFrame(animate);
    }
  }, []);

  const set = useCallback(({ x, y }) => {
    if (x !== undefined) sx.current.setTarget(x);
    if (y !== undefined) sy.current.setTarget(y);
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(animate);
  }, [animate]);

  const reset = useCallback(() => {
    sx.current.setTarget(0); sy.current.setTarget(0);
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(animate);
  }, [animate]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return [pos, set, reset];
}
