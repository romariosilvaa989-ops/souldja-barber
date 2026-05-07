'use client';
import useScrollReveal from '@/components/useScrollReveal';
import Navbar from '@/components/Navbar';
import FloatWA from '@/components/FloatWA';
import Logo from '@/components/Logo';
import HowItWorks from '@/components/HowItWorks';
import styles from './page.module.css';

const WA_LINK    = 'https://wa.me/351937949066';
const INSTA_LINK = 'https://instagram.com/diogosasousa';

const IconWA = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);
const IconInsta = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const PORTFOLIO = [
  { src: '/p1.jpg', tag: 'Skin Fade',    label: 'Degradê Limpo',         desc: 'Transição perfeita do zero ao topo. Linha milimétrica.' },
  { src: '/p2.jpg', tag: 'Slick Back',   label: 'Estilo Clássico',        desc: 'Acabamento penteado com produto. Elegante e intemporal.', wide: true },
  { src: '/p3.jpg', tag: 'Em Acção',     label: 'Profissional ao Trabalho', desc: 'Concentração total. O Diogo no seu elemento.', wide: true },
  { src: '/p4.jpg', tag: 'Wave Cut',     label: 'Textura Definida',       desc: 'Côco com fade lateral. Volume controlado e estilo.' },
  { src: '/p5.jpg', tag: 'Finishing',    label: 'Detalhe Final',          desc: 'O acabamento que separa um bom corte de um corte premium.' },
  { src: '/p6.jpg', tag: 'Premium',      label: 'A Experiência',          desc: 'Cada milímetro tratado com precisão profissional.' },
];

const SERVICES = [
  { group: 'Cortes', icon: '✂', items: [
    { name: 'Corte simples',  price: '10€', note: 'Clássico e limpo' },
    { name: 'Corte degradê',  price: '12€', note: 'Skin fade / mid fade' },
  ]},
  { group: 'Corte + Barba', icon: '⚡', items: [
    { name: 'Corte + barba simples',  price: '15€', note: 'O combo essencial' },
    { name: 'Corte degradê + barba',  price: '17€', note: 'O mais pedido' },
  ]},
  { group: 'Extras', icon: '✦', items: [
    { name: 'Sobrancelha',   price: '3€',  note: 'Definição e simetria' },
    { name: 'Pintar cabelo', price: '+5€', note: 'Cobertura total' },
    { name: 'Pintar barba',  price: '+5€', note: 'Tom natural ou intenso' },
  ]},
];

export default function Home() {
  useScrollReveal();

  return (
    <>
      <Navbar />

      {/* ═══ HERO ═══ */}
      <section className={styles.hero} id="hero">
        <div className={styles.heroBg} style={{ backgroundImage: "url('/hero.jpg')" }} />
        <div className={styles.heroOverlay} />
        <div className={styles.heroScanline} aria-hidden="true" />

        <div className={styles.heroContent}>
          <div className={styles.logoWrap}>
            <Logo size={110} />
          </div>
          <span className={styles.heroBadge}>✦ Barbeiro ao Domicílio ✦</span>
          <h1 className={styles.heroTitle}>
            Nível premium.<br /><em>Na sua casa.</em>
          </h1>
          <p className={styles.heroSubtitle}>Sem filas. Sem espera. Eu vou até si.</p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold">
            <IconWA />
            <span>Agendar pelo WhatsApp</span>
          </a>

          {/* Rating badge */}
          <div className={styles.heroRating}>
            <span className={styles.stars}>★★★★★</span>
            <span className={styles.ratingText}>Avaliação no Instagram &amp; Google</span>
          </div>
        </div>

        <div className={styles.heroScroll}>
          <span>Scroll</span>
          <div className={styles.scrollLine} />
        </div>
      </section>

      {/* ═══ TRUST BAR ═══ */}
      <div className={styles.trustBar}>
        {['100% Profissional', 'Deslocação Incluída', 'Material Premium', 'Resposta Rápida', 'Pontualidade Garantida'].map((t, i) => (
          <span key={i} className={styles.trustItem}>✦ {t}</span>
        ))}
      </div>

      {/* ═══ VALUE PROPS ═══ */}
      <section className={styles.value} id="value">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p className="label">Porquê a Souldja Barber?</p>
          <h2 className={styles.valueTagline}>
            Sem filas. Sem espera.<br /><span>Sem deslocações.</span>
          </h2>
          <p className={styles.valueSub}>A barbearia premium que se adapta ao seu ritmo de vida.</p>
        </div>
        <div className={styles.valueGrid}>
          {[
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
              title: 'Atendimento Exclusivo',
              desc: '100% da atenção focada em si. Sem interrupções, sem pressa, sem outros clientes à espera.' },
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
              title: 'Pontualidade Total',
              desc: 'Respeito absoluto pelo seu tempo. Chego à hora combinada, sempre. Sem excepções.' },
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="20 6 9 17 4 12"/></svg>,
              title: 'Resultado Profissional',
              desc: 'Equipamento premium, técnica apurada e o mesmo nível de qualidade de uma barbearia de topo.' },
          ].map((v, i) => (
            <div key={i} className={`${styles.valueCard} reveal reveal-d${i + 1}`}>
              <div className={styles.valueIcon}>{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ PORTFOLIO ═══ */}
      <section className={styles.portfolio} id="portfolio">
        <div className={`${styles.portfolioHeader} reveal`}>
          <p className="label">Trabalhos Realizados</p>
          <h2 className="title">O Resultado<br />Fala Por Si</h2>
          <div className="divider" />
          <p className={styles.portfolioSub}>Cada corte executado com precisão milimétrica e atenção ao detalhe.</p>
        </div>
        <div className={styles.portfolioGrid}>
          {PORTFOLIO.map((item, i) => (
            <div key={i} className={`${styles.portfolioItem} ${item.wide ? styles.wide : ''} reveal reveal-d${(i % 3) + 1}`}>
              <img src={item.src} alt={item.label} loading="lazy" />
              <div className={styles.portfolioOv}>
                <span className={styles.portfolioTag}>{item.tag}</span>
                <h3>{item.label}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section className={styles.services} id="services">
        <div className="reveal" style={{ marginBottom: '3.5rem' }}>
          <p className="label">Preçário</p>
          <h2 className="title">Serviços &amp;<br />Preços</h2>
          <div className="divider" />
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.88rem' }}>
            Preços transparentes. Sem surpresas.
          </p>
        </div>
        <div className={`${styles.serviceGrid} reveal`}>
          {SERVICES.map((g, gi) => (
            <div key={gi} className={styles.serviceGroup}>
              <p className={styles.serviceGroupTitle}><span>{g.icon}</span> {g.group}</p>
              {g.items.map((it, ii) => (
                <div key={ii} className={styles.serviceItem}>
                  <div>
                    <span className={styles.serviceName}>{it.name}</span>
                    <span className={styles.serviceNote}>{it.note}</span>
                  </div>
                  <span className={styles.servicePrice}>{it.price}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className={`${styles.serviceFooter} reveal`}>
          ✓ Deslocação incluída na zona &nbsp;·&nbsp; Material profissional incluído &nbsp;·&nbsp; Pagamento no local
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section className={styles.about} id="about">
        <div className={`${styles.aboutImageWrap} reveal`}>
          <img src="/about.jpg" alt="Diogo Sousa — Souldja Barber" className={styles.aboutImg} loading="lazy" />
          <div className={styles.aboutAccent} />
          <div className={styles.aboutLogo}>
            <Logo size={70} />
          </div>
        </div>
        <div className={`${styles.aboutText} reveal reveal-d2`}>
          <p className="label">O Barbeiro</p>
          <h2 className="title">Diogo Sousa</h2>
          <div className="divider" />
          <blockquote className={styles.aboutQuote}>
            "Levo qualidade, precisão e conforto directamente até si."
          </blockquote>
          <p className={styles.aboutBody}>
            Sou o Diogo Sousa, fundador da{' '}
            <strong style={{ color: 'var(--gold)' }}>Souldja Barber</strong>. Com paixão obsessiva pelo
            detalhe, decidi trazer a experiência premium directamente à sua porta — sem que precise de
            sair de casa.
          </p>
          <p className={styles.aboutBody}>
            Cada corte é executado com o máximo rigor, utilizando equipamento profissional e técnicas
            actualizadas. O objectivo é sempre o mesmo: levantar-se da cadeira com um resultado que
            impressiona.
          </p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ marginTop: '2.5rem' }}>
            <IconWA /><span>Falar com o Diogo</span>
          </a>
        </div>
      </section>

      {/* ═══ HOW IT WORKS — futurista ═══ */}
      <HowItWorks />

      {/* ═══ INSTAGRAM ═══ */}
      <section className={styles.instagram} id="instagram">
        <div className="reveal" style={{ textAlign: 'center' }}>
          <p className="label">Redes Sociais</p>
          <h2 className={styles.instaTitle}>Siga o Trabalho<br />no Instagram</h2>
          <p className={styles.instaHandle}>@diogosasousa</p>
          <p className={styles.instaSub}>Novos cortes, técnicas e resultados todos os dias.</p>
          <a href={INSTA_LINK} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <IconInsta /> Seguir @diogosasousa
          </a>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section className={styles.finalCta} id="cta">
        <div className={styles.ctaGlow} aria-hidden="true" />
        <div className={`${styles.ctaLogo} reveal`}>
          <Logo size={100} />
        </div>
        <div className="reveal">
          <p className={styles.ctaEyebrow}>Pronto para começar?</p>
          <h2 className={styles.ctaTitle}>
            Marque já o seu corte<br />com a <span>Souldja Barber</span>
          </h2>
          <p className={styles.ctaSub}>A barbearia premium que vai até si. Sem filas, sem espera.</p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ fontSize: '0.88rem', padding: '1.2rem 3rem' }}>
            <IconWA /><span>Falar no WhatsApp</span>
          </a>
          <p className={styles.ctaNote}>Resposta garantida em minutos</p>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className={styles.footer}>
        <div className={styles.footerLeft}>
          <Logo size={36} />
          <div>
            <p className={styles.footerBrand}>Souldja<em>.</em> Barber</p>
            <p className={styles.footerTag}>Barbeiro ao Domicílio Premium</p>
          </div>
        </div>
        <div className={styles.footerLinks}>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={INSTA_LINK} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="#services">Serviços</a>
        </div>
        <p className={styles.footerCopy}>© 2025 Souldja Barber · Todos os direitos reservados</p>
      </footer>

      <FloatWA />
    </>
  );
}
