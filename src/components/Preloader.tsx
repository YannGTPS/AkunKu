import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<'in' | 'hold' | 'out' | 'done'>('in');

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(setTimeout(() => setPhase('hold'), 600));
    timers.push(setTimeout(() => setPhase('out'), 1400));
    timers.push(setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 1900));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        background: '#ffffff',
        opacity: phase === 'out' ? 0 : 1,
        transition: phase === 'out' ? 'opacity 500ms ease-in-out' : 'none',
        pointerEvents: phase === 'out' ? 'none' : 'auto',
      }}
    >
      <span
        className="text-2xl font-medium tracking-tight"
        style={{
          opacity: phase === 'in' ? 1 : phase === 'hold' ? 1 : 0,
          transition: phase === 'in' ? 'opacity 600ms ease-out' : phase === 'out' ? 'opacity 500ms ease-in-out' : 'none',
        }}
      >
        Akun<span style={{ color: '#6e2c82' }}>Ku</span>
      </span>
    </div>
  );
}
