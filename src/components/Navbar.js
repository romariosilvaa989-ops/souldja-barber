'use client';
import { useState, useEffect } from 'react';
import Logo from './Logo';
import styles from './Navbar.module.css';

const WA_LINK = 'https://wa.me/351937949066';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <a href="#hero" className={styles.brand}>
          <Logo size={36} />
          <span className={styles.brandName}>Souldja<em>.</em></span>
        </a>
        <ul className={styles.links}>
          <li><a href="#portfolio">Trabalhos</a></li>
          <li><a href="#services">Serviços</a></li>
          <li><a href="#about">Sobre</a></li>
          <li><a href="#how">Como funciona</a></li>
        </ul>
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className={styles.cta}>
          Agendar
        </a>
        <button
          className={styles.hamburger}
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`${styles.mobileMenu} ${open ? styles.open : ''}`}>
        <button className={styles.closeBtn} onClick={close} aria-label="Fechar">✕</button>
        <a href="#portfolio" onClick={close}>Trabalhos</a>
        <a href="#services"  onClick={close}>Serviços</a>
        <a href="#about"     onClick={close}>Sobre</a>
        <a href="#how"       onClick={close}>Como funciona</a>
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className={styles.mobileCta} onClick={close}>
          Agendar
        </a>
      </div>
    </>
  );
}
