'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './HowItWorks.module.css';

const STEPS = [
  {
    n: '01',
    label: 'Mensagem',
    title: 'Envie um WhatsApp',
    desc: 'Diga-me o que precisa. Em poucos minutos respondo com tudo confirmado.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M28 19c0 1.5-1 2.5-2.5 2.5H10l-5 5V8.5C5 7 6 6 7.5 6h18C27 6 28 7 28 8.5V19z"
              stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
        <circle cx="11" cy="13.5" r="1" fill="currentColor"/>
        <circle cx="16.5" cy="13.5" r="1" fill="currentColor"/>
        <circle cx="22" cy="13.5" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    n: '02',
    label: 'Agenda',
    title: 'Marca o Horário',
    desc: 'Escolha o dia e hora que melhor encaixa na sua agenda. Sou flexível.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="7" width="22" height="20" rx="2" stroke="currentColor" strokeWidth="1.6"/>
        <line x1="5" y1="13" x2="27" y2="13" stroke="currentColor" strokeWidth="1.6"/>
        <line x1="11" y1="4" x2="11" y2="9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <line x1="21" y1="4" x2="21" y2="9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <circle cx="11" cy="18.5" r="1.4" fill="currentColor"/>
        <circle cx="16" cy="18.5" r="1.4" fill="currentColor"/>
        <circle cx="21" cy="18.5" r="1.4" fill="var(--gold)"/>
        <circle cx="11" cy="23" r="1.4" fill="currentColor"/>
        <circle cx="16" cy="23" r="1.4" fill="currentColor"/>
      </svg>
    ),
  },
  {
    n: '03',
    label: 'Em Casa',
    title: 'Recebo em sua Casa',
    desc: 'Chego pontualmente com material profissional. Só precisa de se sentar.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 14L16 4L28 14V26C28 27 27 28 26 28H6C5 28 4 27 4 26V14Z"
              stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M12 28V18H20V28" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
        <circle cx="22" cy="11" r="1.5" fill="var(--gold)"/>
      </svg>
    ),
  },
  {
    n: '04',
    label: 'Resultado',
    title: 'Sai a brilhar',
    desc: 'Levante-se com um corte premium. Sem filas, sem espera, sem stress.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 4L18.5 12L26.5 12L20 17L22.5 25L16 20L9.5 25L12 17L5.5 12L13.5 12L16 4Z"
              stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Start animating when section is 60% visible from top
      const total = rect.height + vh * 0.4;
      const scrolled = vh - rect.top;
      const pct = Math.max(0, Math.min(1, scrolled / total));
      setProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className={styles.section} id="how" ref={containerRef}>
      {/* Decorative grid background */}
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className={`${styles.header} reveal`}>
        <p className="label">Como Funciona</p>
        <h2 className="title" style={{ textAlign: 'center' }}>
          Da mensagem<br /><em>ao corte premium.</em>
        </h2>
        <div className="divider" style={{ margin: '1.5rem auto 0' }} />
      </div>

      <div className={styles.timeline}>
        {/* Animated vertical line */}
        <div className={styles.line} aria-hidden="true">
          <div
            className={styles.lineFill}
            style={{ height: `${progress * 100}%` }}
          />
        </div>

        {STEPS.map((step, i) => {
          const stepActive = progress > i / STEPS.length;
          return (
            <div
              key={i}
              className={`${styles.step} ${stepActive ? styles.active : ''} ${i % 2 === 0 ? styles.left : styles.right}`}
            >
              <div className={styles.dot}>
                <div className={styles.dotInner} />
                <div className={styles.dotPulse} />
              </div>

              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.stepN}>{step.n}</span>
                  <span className={styles.stepLabel}>{step.label}</span>
                </div>
                <div className={styles.iconWrap}>{step.icon}</div>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardDesc}>{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
