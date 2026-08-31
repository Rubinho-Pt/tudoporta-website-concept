'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Award, Camera, Check, Clock3, Mail, MapPin, Menu, MessageCircle, Phone, Ruler, ShieldCheck, X } from 'lucide-react';

const services = [
  { title: 'Portas', subtitle: 'Entrada, garagem e indústria', image: '/images/porta-garagem-verde.jpg' },
  { title: 'Portões & Automatismos', subtitle: 'Conforto, controlo e segurança', image: '/images/portao-moderno.jpg' },
  { title: 'Grades', subtitle: 'Proteção com desenho à medida', image: '/images/portao-horizontal.jpg' },
];
const projects = [
  { src: '/images/portao-perimetro.jpg', alt: 'Portão grafite instalado pela Tudoporta' },
  { src: '/images/portao-branco.jpg', alt: 'Portão branco com porta pedonal' },
  { src: '/images/portao-vermelho.jpg', alt: 'Portão de correr vermelho' },
  { src: '/images/portas-industriais.jpg', alt: 'Portas seccionadas numa instalação industrial' },
];
const steps = [
  { icon: ShieldCheck, label: 'Escolha a solução' }, { icon: Ruler, label: 'Indique as medidas' },
  { icon: Camera, label: 'Junte fotografias' }, { icon: MapPin, label: 'Diga-nos a localização' },
];

function BrandLogo({ className = '' }: { className?: string }) {
  return <Image className={className} src="/logo-white.png" alt="Tudoporta" width={255} height={42} priority />;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [product, setProduct] = useState('');
  const [location, setLocation] = useState('');
  const [measurements, setMeasurements] = useState('');
  const mailHref = useMemo(() => {
    const subject = encodeURIComponent(`Pedido de orçamento — ${product || 'Tudoporta'}`);
    const body = encodeURIComponent(`Olá Tudoporta,\n\nPretendo pedir um orçamento.\nSolução: ${product || 'por definir'}\nMedidas aproximadas: ${measurements || 'por indicar'}\nLocalização: ${location || 'por indicar'}\n\nPodem contactar-me para continuar o pedido.`);
    return `mailto:mail@tudoporta.com?subject=${subject}&body=${body}`;
  }, [location, measurements, product]);

  return <main>
    <header className="site-header">
      <a href="#inicio" className="brand" aria-label="Tudoporta — início"><BrandLogo /></a>
      <nav className="desktop-nav" aria-label="Navegação principal"><a href="#inicio">Início</a><a href="#solucoes">Produtos</a><a href="#obras">Obras</a><a href="#empresa">Empresa</a><a href="#contactos">Contactos</a></nav>
      <div className="header-actions"><a className="phone-link" href="tel:+351276324804"><Phone />276 324 804</a><button className="outline-button" onClick={() => setAssistantOpen(true)}>Pedir orçamento</button><button className="menu-button" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
      {menuOpen && <nav className="mobile-nav"><a href="#solucoes" onClick={() => setMenuOpen(false)}>Produtos</a><a href="#obras" onClick={() => setMenuOpen(false)}>Obras</a><a href="#empresa" onClick={() => setMenuOpen(false)}>Empresa</a><a href="#contactos" onClick={() => setMenuOpen(false)}>Contactos</a></nav>}
    </header>
    <section id="inicio" className="hero"><Image src="/images/hero-portao-grafite.jpg" alt="Portão automático grafite instalado pela Tudoporta" fill priority sizes="100vw" /><div className="hero-overlay" /><div className="hero-content container"><p className="eyebrow">Portas <span /> Portões <span /> Automatismos <span /> Grades</p><h1>Abrimos caminho<br />à sua segurança.</h1><p className="hero-copy">Soluções à medida, instalação profissional e assistência em Chaves e região.</p><div className="hero-buttons"><button className="primary-button" onClick={() => setAssistantOpen(true)}>Pedir orçamento <ArrowRight /></button><a className="ghost-button" href="mailto:mail@tudoporta.com"><MessageCircle /> Falar connosco</a></div><div className="trust-line"><span><Check />Experiência local</span><span><Check />Soluções à medida</span><span><Check />Instalação profissional</span></div></div></section>
    <section id="solucoes" className="section container"><div className="section-heading"><p className="kicker">O que fazemos</p><h2>Soluções feitas para durar</h2><p>Projetamos, instalamos e acompanhamos cada solução para garantir segurança, conforto e fiabilidade.</p></div><div className="service-grid">{services.map((s) => <article className="service-card" key={s.title}><Image src={s.image} alt={`${s.title} — trabalho Tudoporta`} width={800} height={640} sizes="(max-width: 760px) 100vw, 33vw" /><div><h3>{s.title}</h3><p>{s.subtitle}</p><ArrowRight /></div></article>)}</div></section>
    <section id="obras" className="section projects-section container"><div className="section-title-row"><div><p className="kicker">Portefólio</p><h2>Obras que falam por nós</h2></div><a href="https://www.instagram.com/tudoportalda/" target="_blank" rel="noopener noreferrer">Ver mais no Instagram <ArrowRight /></a></div><div className="project-grid">{projects.map((p, i) => <figure key={p.src} className={`project-${i + 1}`}><Image src={p.src} alt={p.alt} width={1000} height={760} sizes="(max-width: 760px) 100vw, 50vw" /></figure>)}</div></section>
    <section id="empresa" className="trust-section"><div className="container trust-grid"><div><p className="kicker light">A Tudoporta</p><h2>Rigor de quem conhece o ofício.</h2><p>Da medição à instalação, acompanhamos cada projeto com proximidade, assistência técnica e atenção ao detalhe.</p></div><div className="trust-stat"><Award /><strong>+20</strong><span>anos de experiência</span></div><div className="trust-stat"><Clock3 /><strong>Resposta</strong><span>rápida e próxima</span></div><div className="trust-stat"><MapPin /><strong>Chaves</strong><span>e região</span></div></div></section>
    <section className="section process-section container"><div className="section-heading"><p className="kicker">Simples e direto</p><h2>O seu orçamento em 4 passos</h2></div><div className="steps">{steps.map((s, i) => { const Icon = s.icon; return <div className="step" key={s.label}><span className="step-number">0{i + 1}</span><Icon /><p>{s.label}</p></div>; })}</div></section>
    <section className="cta-section"><div className="container"><p className="kicker light">Vamos conversar</p><h2>Tem um projeto em mente?</h2><p>Conte-nos o que precisa. Ajudamos a encontrar a solução indicada para o seu espaço.</p><button className="primary-button" onClick={() => setAssistantOpen(true)}>Começar pedido de orçamento <ArrowRight /></button></div></section>
    <footer id="contactos"><div className="container footer-grid"><div><BrandLogo className="footer-logo" /><p>Portas · Portões · Automatismos · Grades</p></div><div><h3>Contactos</h3><a href="tel:+351276324804"><Phone />276 324 804</a><a href="mailto:mail@tudoporta.com"><Mail />mail@tudoporta.com</a><span><MapPin />Zona Industrial de Bóbeda, Chaves</span></div><div><h3>Redes</h3><a href="https://www.instagram.com/tudoportalda/" target="_blank" rel="noopener noreferrer"><Camera />@tudoportalda</a></div></div><div className="container footer-bottom"><span>© 2026 Tudoporta. Demonstração de conceito.</span><span>Privacidade por desenho · Sem recolha automática de dados</span></div></footer>
    <button className="assistant-launcher" onClick={() => setAssistantOpen(true)} aria-label="Abrir assistente de orçamento"><MessageCircle /><span>Assistente Tudoporta</span></button>
    {assistantOpen && <dialog className="assistant-panel" open aria-labelledby="assistant-title"><div className="assistant-header"><div><strong id="assistant-title">Assistente Tudoporta</strong><span><i /> Demonstração segura</span></div><button onClick={() => setAssistantOpen(false)} aria-label="Fechar assistente"><X /></button></div><div className="assistant-body"><p className="bubble">Olá! Posso ajudar a preparar o seu pedido de orçamento.</p><label>Que solução procura?<select value={product} onChange={(e) => setProduct(e.target.value)}><option value="">Selecione uma opção</option><option>Porta</option><option>Portão automático</option><option>Grade</option><option>Assistência técnica</option></select></label><label>Medidas aproximadas<input maxLength={100} value={measurements} onChange={(e) => setMeasurements(e.target.value)} placeholder="Ex.: 3 m × 2 m" /></label><label>Localização<input maxLength={80} value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Ex.: Chaves" /></label><p className="privacy-note"><ShieldCheck />Esta demonstração não guarda nem envia os dados automaticamente.</p><a className={`assistant-submit ${!product ? 'disabled' : ''}`} href={product ? mailHref : undefined} aria-disabled={!product}>Continuar por email <ArrowRight /></a></div></dialog>}
  </main>;
}



