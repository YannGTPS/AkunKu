import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { testimonials } from '@/data/testimonials';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll('.testimonial-card');
    gsap.fromTo(
      cards,
      { x: 60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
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

  const scroll = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const amount = dir === 'left' ? -424 : 424;
    carouselRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      style={{ background: '#111111', color: '#ffffff', padding: '120px 0' }}
    >
      <div className="container-main">
        {/* Header */}
        <div className="text-center">
          <h2
            className="font-normal"
            style={{ fontSize: 'clamp(28px, 4vw, 64px)', lineHeight: 1.1, color: '#ffffff' }}
          >
            Testimoni
          </h2>
          <p className="mt-3 text-base" style={{ color: '#a0a0a0' }}>
            Apa kata komunitas AkunKu
          </p>
        </div>

        {/* Carousel */}
        <div className="relative" style={{ marginTop: '80px' }}>
          {/* Navigation Arrows */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300"
            style={{ background: '#ffffff', color: '#000000' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#6e2c82';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ffffff';
              e.currentTarget.style.color = '#000000';
            }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300"
            style={{ background: '#ffffff', color: '#000000' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#6e2c82';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ffffff';
              e.currentTarget.style.color = '#000000';
            }}
          >
            <ChevronRight size={20} />
          </button>

          {/* Cards */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-16"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="testimonial-card flex-shrink-0 snap-start"
                style={{
                  background: '#1a1a1a',
                  borderRadius: '16px',
                  padding: '32px',
                  width: 'min(400px, 85vw)',
                }}
              >
                <Quote size={32} style={{ color: '#6e2c82' }} />
                <p className="mt-4 text-base" style={{ color: '#ffffff', lineHeight: 1.6 }}>
                  {t.quote}
                </p>
                <div className="flex items-center gap-3 mt-6">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-10 h-10 rounded-full object-cover"
                    style={{ background: '#333' }}
                  />
                  <div>
                    <p className="text-sm font-medium">{t.author}</p>
                    <p className="text-xs" style={{ color: '#a0a0a0' }}>
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .overflow-x-auto::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
