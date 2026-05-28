import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { stats } from '@/data/testimonials';

gsap.registerPlugin(ScrollTrigger);

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const items = sectionRef.current.querySelectorAll('.stat-item');
    gsap.fromTo(
      items,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === sectionRef.current) t.kill();
      });
    };
  }, []);

  return (
    <section style={{ background: '#111111', color: '#ffffff', padding: '80px 0' }}>
      <div ref={sectionRef} className="container-main" style={{ maxWidth: '1200px' }}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="stat-item text-center relative"
              style={{
                borderRight: index < stats.length - 1 ? '1px solid #333' : 'none',
                padding: '0 16px',
              }}
            >
              <div
                className="font-normal"
                style={{
                  fontSize: 'clamp(28px, 4vw, 64px)',
                  lineHeight: 1.1,
                  color: '#ffffff',
                }}
              >
                {stat.value}
              </div>
              <div
                className="mt-2 font-mono-data uppercase tracking-wider"
                style={{ fontSize: '12px', color: '#a0a0a0' }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
