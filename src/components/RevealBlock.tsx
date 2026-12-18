import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: 'up' | 'scale';
  as?: 'div' | 'article';
}

export function RevealBlock({
  children,
  className = '',
  delayMs = 0,
  variant = 'up',
  as = 'div',
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement & HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    variant === 'scale' ? 'opacity-0 scale-95' : 'opacity-0 translate-y-5';
  const shownTransform = 'opacity-100 translate-y-0 scale-100';

  const Tag = as;

  return (
    <Tag
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        visible ? shownTransform : hiddenTransform
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
