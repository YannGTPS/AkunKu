import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  y?: number;
  x?: number;
  opacity?: number;
  duration?: number;
  stagger?: number;
  start?: string;
  children?: boolean;
  scale?: number;
}

export function useScrollReveal<T extends HTMLElement>(options: ScrollRevealOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const {
      y = 40,
      x = 0,
      opacity = 0,
      duration = 0.6,
      stagger = 0.1,
      start = 'top 80%',
      children = false,
      scale,
    } = options;

    const targets = children ? ref.current.children : ref.current;

    const fromVars: gsap.TweenVars = { opacity };
    if (y !== 0) fromVars.y = y;
    if (x !== 0) fromVars.x = x;
    if (scale !== undefined) fromVars.scale = scale;

    const toVars: gsap.TweenVars = {
      opacity: 1,
      duration,
      ease: 'power3.out',
      stagger: children ? stagger : 0,
      scrollTrigger: {
        trigger: ref.current,
        start,
        toggleActions: 'play none none none',
      },
    };
    if (y !== 0) toVars.y = 0;
    if (x !== 0) toVars.x = 0;
    if (scale !== undefined) toVars.scale = 1;

    gsap.fromTo(targets, fromVars, toVars);

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === ref.current) t.kill();
      });
    };
  }, []);

  return ref;
}
