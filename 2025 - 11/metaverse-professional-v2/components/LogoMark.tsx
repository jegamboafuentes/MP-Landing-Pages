import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface LogoMarkProps {
  className?: string;
  glow?: boolean;
  alt?: string;
  /** Turn the face toward the pointer, a finger, or the phone's tilt. */
  look?: boolean;
}

const MAX_TURN = 14;

function clampUnit(value: number) {
  return Math.max(-1, Math.min(1, value));
}

export const LogoMark: React.FC<LogoMarkProps> = ({ className = '', glow = false, alt = 'Metaverse Professional', look = false }) => {
  const reduce = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const leanX = useMotionValue(0);
  const leanY = useMotionValue(0);
  const glintTargetX = useMotionValue(0);
  const glintTargetY = useMotionValue(0);
  const glintOpacityTarget = useMotionValue(0);
  const spring = { stiffness: 160, damping: 18, mass: 0.35 };
  const rotateX = useSpring(targetX, spring);
  const rotateY = useSpring(targetY, spring);
  const shiftX = useSpring(leanX, spring);
  const shiftY = useSpring(leanY, spring);
  const glintX = useSpring(glintTargetX, spring);
  const glintY = useSpring(glintTargetY, spring);
  const glintOpacity = useSpring(glintOpacityTarget, spring);

  useEffect(() => {
    if (!look || reduce) return;
    const node = frame.current;
    if (!node) return;

    const aim = (nx: number, ny: number) => {
      const { width, height } = node.getBoundingClientRect();
      const x = clampUnit(nx);
      const y = clampUnit(ny);
      targetY.set(-x * MAX_TURN);
      targetX.set(y * MAX_TURN);
      leanX.set(x * width * 0.04);
      leanY.set(y * height * 0.04);
      glintTargetX.set(x * width * 0.1);
      glintTargetY.set(y * height * 0.045);
      glintOpacityTarget.set(Math.min(1, Math.hypot(x, y)));
    };

    const reset = () => {
      targetX.set(0);
      targetY.set(0);
      leanX.set(0);
      leanY.set(0);
      glintTargetX.set(0);
      glintTargetY.set(0);
      glintOpacityTarget.set(0);
    };

    const lookAt = (clientX: number, clientY: number) => {
      const rect = node.getBoundingClientRect();
      const nx = (clientX - (rect.left + rect.width / 2)) / (rect.width * 1.15);
      const ny = (clientY - (rect.top + rect.height / 2)) / (rect.height * 1.15);
      aim(nx, ny);
    };

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    let touching = false;
    let hold: { beta: number; gamma: number } | null = null;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        if (touching) lookAt(event.clientX, event.clientY);
        return;
      }
      if (coarse) return;
      lookAt(event.clientX, event.clientY);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') return;
      touching = true;
      lookAt(event.clientX, event.clientY);
      const orientation = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<PermissionState | string> };
      if (typeof orientation.requestPermission === 'function') {
        orientation.requestPermission().catch(() => undefined);
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') return;
      touching = false;
      if (!coarse || hold === null) reset();
    };

    const onLeaveWindow = (event: MouseEvent) => {
      if (coarse || event.relatedTarget) return;
      reset();
    };

    const onOrientation = (event: DeviceOrientationEvent) => {
      if (!coarse || touching || event.beta == null || event.gamma == null) return;
      if (!hold) hold = { beta: event.beta, gamma: event.gamma };
      const nx = (event.gamma - hold.gamma) / 22;
      const ny = (event.beta - hold.beta) / 22;
      aim(nx, ny);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp);
    document.documentElement.addEventListener('mouseout', onLeaveWindow);
    window.addEventListener('deviceorientation', onOrientation);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.documentElement.removeEventListener('mouseout', onLeaveWindow);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, [look, reduce, targetX, targetY, leanX, leanY, glintTargetX, glintTargetY, glintOpacityTarget]);

  const tracking = look && !reduce;

  return (
    <div className={`relative ${className}`}>
      {glow && (
        <>
          <motion.div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full border border-cyan-400/30"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -inset-12 rounded-full border border-dashed border-fuchsia-400/40"
            animate={reduce ? undefined : { rotate: -360 }}
            transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          />
          <div aria-hidden="true" className="absolute inset-4 rounded-full bg-cyan-400/25 blur-3xl" />
          <div aria-hidden="true" className="absolute inset-10 rounded-full bg-fuchsia-500/20 blur-2xl" />
        </>
      )}
      <div ref={frame} className="relative z-10 h-full w-full [perspective:800px]">
        <motion.div
          data-testid={look ? 'hero-logo-tilt' : undefined}
          className="relative h-full w-full"
          style={tracking ? { rotateX, rotateY, x: shiftX, y: shiftY } : undefined}
        >
          <motion.img
            src="/assets/LOGO_V2.1.png"
            alt={alt}
            className="logo-orb h-full w-full object-contain"
            animate={glow && !reduce ? { y: [0, -8, 0] } : undefined}
            transition={glow && !reduce ? { duration: 6, repeat: Infinity, ease: 'easeInOut' } : undefined}
          />
          {tracking && (
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[41%] h-[14%] w-[32%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[40%]">
              <motion.div
                data-testid="hero-logo-glint"
                style={{ x: glintX, y: glintY, opacity: glintOpacity }}
                className="absolute left-1/2 top-1/2 h-[46%] w-[20%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 blur-[1.5px]"
              />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
