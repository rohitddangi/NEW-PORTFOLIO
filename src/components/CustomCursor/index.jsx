import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let rafId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      }
    };

    const onEnter = () => setIsHovering(true);
    const onLeave = () => setIsHovering(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMove, { passive: true });

    const interactables = document.querySelectorAll('a, button, [data-cursor="hover"]');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
    return null;
  }

  return (
    <>
      {/* Dot — snaps instantly */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovering ? '10px' : '6px',
          height: isHovering ? '10px' : '6px',
          borderRadius: '50%',
          background: 'var(--accent-gold)',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          marginLeft: isHovering ? '-5px' : '-3px',
          marginTop: isHovering ? '-5px' : '-3px',
          transition: 'width 0.2s, height 0.2s, background 0.2s',
          boxShadow: '0 0 8px var(--accent-gold-glow)',
          opacity: isVisible ? 1 : 0,
        }}
      />
      {/* Ring — follows with lag */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovering ? '44px' : '32px',
          height: isHovering ? '44px' : '32px',
          borderRadius: '50%',
          border: `1.5px solid ${isHovering ? 'var(--accent-gold)' : 'rgba(223,186,115,0.45)'}`,
          pointerEvents: 'none',
          zIndex: 99998,
          marginLeft: isHovering ? '-22px' : '-16px',
          marginTop: isHovering ? '-22px' : '-16px',
          transition: 'width 0.3s, height 0.3s, border-color 0.3s, margin 0.3s',
          opacity: isVisible ? 1 : 0,
          backdropFilter: isHovering ? 'blur(2px)' : 'none',
        }}
      />
    </>
  );
}
