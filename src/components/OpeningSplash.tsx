'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { BRAND } from '@/data/siteContent';
import { useUIState } from '@/context/UIStateContext';

const SESSION_KEY = 'az_opening_seen';
const SPLASH_ATTR = 'data-az-splash';
const ASSEMBLE_DURATION_MS = 1250;
const MAX_WAIT_READY_MS = 1600;
const FLY_DURATION_S = 0.8;
const HANDOFF_MS = 130;

declare global {
  interface Window {
    __azSplashFailsafe?: number;
  }
}

function clearPreHydrationShield() {
  if (typeof window === 'undefined') return;
  if (window.__azSplashFailsafe !== undefined) {
    window.clearTimeout(window.__azSplashFailsafe);
    window.__azSplashFailsafe = undefined;
  }
  document.documentElement.removeAttribute(SPLASH_ATTR);
}

const BOX_SIZE = 216;
const SYMBOL_EMBLEM_W_RATIO = 244 / 500;
const HORIZ_EMBLEM_X_RATIO = 15 / 1740;
const HORIZ_EMBLEM_Y_RATIO = 17 / 304;
const HORIZ_EMBLEM_W_RATIO = 296 / 1740;
const HORIZ_EMBLEM_H_RATIO = 271 / 304;

type SplashPhase = 'idle' | 'assemble' | 'fly' | 'handoff' | 'done';

interface FlipTarget {
  x: number;
  y: number;
  scale: number;
}

const EMBLEM_PIECES = [
  {
    id: 'upper-pill',
    clipPath: 'polygon(32% 26%, 58% 26%, 58% 40%, 42% 61%, 32% 61%)',
    fromX: -26,
    fromY: -34,
    fromScale: 0.78,
    delay: 0,
    duration: 0.9,
  },
  {
    id: 'lower-pill',
    clipPath: 'polygon(42% 61%, 58% 40%, 67% 40%, 67% 58%, 60% 74%, 42% 74%)',
    fromX: 22,
    fromY: 34,
    fromScale: 0.78,
    delay: 0.01,
    duration: 0.9,
  },
  {
    id: 'left-dot',
    clipPath: 'polygon(24% 59%, 39% 59%, 39% 74%, 24% 74%)',
    fromX: -32,
    fromY: 22,
    fromScale: 0.45,
    delay: 0.2,
    duration: 0.9,
  },
  {
    id: 'right-dot',
    clipPath: 'polygon(61% 59%, 76% 59%, 76% 74%, 61% 74%)',
    fromX: 32,
    fromY: 22,
    fromScale: 0.45,
    delay: 0.3,
    duration: 0.9,
  },
] as const;

export function OpeningSplash() {
  const reduced = useReducedMotion();
  const { setIsLogoHandoffActive } = useUIState();
  const [phase, setPhase] = useState<SplashPhase>('idle');
  const [flipTarget, setFlipTarget] = useState<FlipTarget | null>(null);

  const phaseRef = useRef<SplashPhase>('idle');
  const timersRef = useRef<number[]>([]);

  const updatePhase = useCallback((next: SplashPhase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const finishImmediately = useCallback(() => {
    clearTimers();
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch { }
    clearPreHydrationShield();
    setIsLogoHandoffActive(false);
    updatePhase('done');
  }, [clearTimers, setIsLogoHandoffActive, updatePhase]);

  const measureNavbarEmblemTarget = useCallback((): FlipTarget | null => {
    const logoImg = document.querySelector<HTMLImageElement>(
      '[data-az-navbar-logo="true"] img'
    );
    if (!logoImg) return null;
    const rect = logoImg.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const targetEmblemX = rect.left + rect.width * HORIZ_EMBLEM_X_RATIO;
    const targetEmblemY = rect.top + rect.height * HORIZ_EMBLEM_Y_RATIO;
    const targetEmblemW = rect.width * HORIZ_EMBLEM_W_RATIO;
    const targetEmblemH = rect.height * HORIZ_EMBLEM_H_RATIO;

    const targetCenterX = targetEmblemX + targetEmblemW / 2;
    const targetCenterY = targetEmblemY + targetEmblemH / 2;
    const targetScale = targetEmblemW / (BOX_SIZE * SYMBOL_EMBLEM_W_RATIO);

    return {
      x: targetCenterX - window.innerWidth / 2,
      y: targetCenterY - window.innerHeight / 2,
      scale: targetScale,
    };
  }, []);

  const beginFlight = useCallback(() => {
    if (phaseRef.current !== 'assemble') return;
    const target = measureNavbarEmblemTarget();
    if (!target) {
      finishImmediately();
      return;
    }
    setFlipTarget(target);
    updatePhase('fly');

    const handoffTimer = window.setTimeout(() => {
      if (phaseRef.current !== 'fly') return;
      setIsLogoHandoffActive(false);
      updatePhase('handoff');

      const doneTimer = window.setTimeout(() => {
        updatePhase('done');
      }, HANDOFF_MS);
      timersRef.current.push(doneTimer);
    }, Math.round(FLY_DURATION_S * 1000 * 0.85));

    timersRef.current.push(handoffTimer);
  }, [finishImmediately, measureNavbarEmblemTarget, setIsLogoHandoffActive, updatePhase]);

  // Drop the pre-hydration CSS shield only after React's z-[70] #090909 backdrop
  // has committed, preventing any single-frame homepage flash between layers.
  useEffect(() => {
    if (phase === 'assemble') {
      clearPreHydrationShield();
    }
  }, [phase]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (reduced) {
      clearPreHydrationShield();
      return;
    }

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      alreadySeen = false;
    }

    const isPending = document.documentElement.getAttribute(SPLASH_ATTR) === 'pending';

    if (alreadySeen || !isPending) {
      clearPreHydrationShield();
      return;
    }

    let cancelled = false;
    let isPageReady = document.readyState === 'complete';
    let isAssembled = false;

    const tryFly = () => {
      if (!cancelled && isPageReady && isAssembled && phaseRef.current === 'assemble') {
        beginFlight();
      }
    };

    const onLoad = () => {
      if (cancelled) return;
      isPageReady = true;
      tryFly();
    };

    if (!isPageReady) {
      window.addEventListener('load', onLoad, { once: true });
    }

    // Start on the next animation frame while the CSS shield holds #090909 from
    // first paint. Avoids synchronous setState in useEffect and keeps zero flash.
    const startRaf = window.requestAnimationFrame(() => {
      if (cancelled) return;

      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch { }

      setIsLogoHandoffActive(true);
      updatePhase('assemble');

      const assembleTimer = window.setTimeout(() => {
        isAssembled = true;
        tryFly();
      }, ASSEMBLE_DURATION_MS);

      // Safe fallback cap if a slow external resource delays window.load
      const maxWaitTimer = window.setTimeout(() => {
        isPageReady = true;
        isAssembled = true;
        tryFly();
      }, MAX_WAIT_READY_MS);

      timersRef.current.push(assembleTimer, maxWaitTimer);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(startRaf);
      window.removeEventListener('load', onLoad);
      clearTimers();
      clearPreHydrationShield();
      setIsLogoHandoffActive(false);
    };
  }, [beginFlight, clearTimers, reduced, setIsLogoHandoffActive, updatePhase]);

  // Allow user interaction to interrupt cleanly
  useEffect(() => {
    if (phase !== 'assemble' && phase !== 'fly') return;
    const interrupt = () => finishImmediately();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finishImmediately();
      }
    };

    window.addEventListener('pointerdown', interrupt, { once: true, passive: true });
    window.addEventListener('wheel', interrupt, { once: true, passive: true });
    window.addEventListener('keydown', onKeyDown, { once: true });

    return () => {
      window.removeEventListener('pointerdown', interrupt);
      window.removeEventListener('wheel', interrupt);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [finishImmediately, phase]);

  if (phase === 'idle' || phase === 'done') {
    return null;
  }

  const isFlying = phase === 'fly' || phase === 'handoff';

  return (
    <div
      aria-hidden="true"
      data-az-opening-splash={phase}
      className="fixed inset-0 z-[70] pointer-events-auto"
    >
      {/* Clean obsidian backdrop matching AutomateZero's hero surface */}
      <m.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isFlying ? 0 : 1 }}
        transition={{
          duration: phase === 'handoff' ? 0.14 : 0.44,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 bg-[#090909]"
      />

      {/* Center-to-navbar FLIP emblem container */}
      <m.div
        initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
        animate={
          isFlying && flipTarget
            ? {
              x: flipTarget.x,
              y: flipTarget.y,
              scale: flipTarget.scale,
              opacity: phase === 'handoff' ? 0 : 1,
            }
            : { x: 0, y: 0, scale: 1, opacity: 1 }
        }
        transition={{
          x: { duration: FLY_DURATION_S, ease: [0.22, 1, 0.36, 1] },
          y: { duration: FLY_DURATION_S, ease: [0.22, 1, 0.36, 1] },
          scale: { duration: FLY_DURATION_S, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.12, ease: 'linear' },
        }}
        style={{
          width: BOX_SIZE,
          height: BOX_SIZE,
          marginLeft: -BOX_SIZE / 2,
          marginTop: -BOX_SIZE / 2,
        }}
        className="fixed left-1/2 top-1/2 origin-center will-change-transform"
      >
        {EMBLEM_PIECES.map((piece) => (
          <m.div
            key={piece.id}
            initial={{
              x: piece.fromX,
              y: piece.fromY,
              scale: piece.fromScale,
              opacity: 0,
            }}
            animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            transition={{
              duration: piece.duration,
              delay: piece.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ clipPath: piece.clipPath }}
            className="absolute inset-0 will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.assets.symbolLogo}
              alt=""
              width={500}
              height={500}
              decoding="sync"
              className="h-full w-full object-contain select-none"
              draggable={false}
            />
          </m.div>
        ))}
      </m.div>
    </div>
  );
}
