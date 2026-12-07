import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, ArrowRight, Check, ChevronLeft, ChevronRight, Clock3, HardHat, Mountain, UsersRound, HeartPulse, Sheet, ShieldCheck, MessageCircle, Pause, Play } from 'lucide-react';
import logo from '@/assets/logo.asset.json';
import landscape from '@/assets/landscape.asset.json';
import { courseQuote, whatsappUrl, type Course } from '@/lib/courses';

export function Brand({ compact = false }: { compact?: boolean }) {
 return <span className={`brand ${compact ? 'brand-compact' : ''}`}><img src={logo.url} alt="" width={40} height={44} /><span className="brand-text"><strong>MEDUCC <span>ATACAMA</span></strong><small>CAPACITACIONES</small></span></span>;
}
export function WhatsAppButton({ children = 'Cotizar por WhatsApp', message = 'Hola, quiero información para cotizar una capacitación con OTEC MEDUCC Atacama.', className = '' }: { children?: ReactNode; message?: string; className?: string }) {
 return <a className={`wa-button ${className}`} href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" />{children}<ArrowUpRight size={17} aria-hidden="true" /></a>;
}
export function CourseCard({ course }: { course: Course }) {
 const Icon = course.icon;
 return <article className="course-card"><div className={`course-art art-${course.id}`}>
  <img className="course-landscape" src={landscape.url} alt="" width={1586} height={992} loading="lazy" /><span className="category-label">{course.category}</span><span className="course-brand"><Brand compact /></span>
  <Icon className="course-icon" size={82} strokeWidth={1.3} aria-hidden="true" />
  <span className="hour-pill"><Clock3 size={13} />{course.hours} horas</span>
 </div><div className="course-body"><h3>{course.name}</h3><p>{course.description}</p><div className="tags">{course.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="course-quote" href={courseQuote(course)} target="_blank" rel="noopener noreferrer" aria-label={`Cotizar ${course.name} por WhatsApp`}><MessageCircle size={17} />Cotizar este curso<ArrowUpRight size={17} /></a></div></article>;
}
const slides = [
 { label: 'SEGURIDAD Y DESARROLLO MINERO', title: 'Capacitación que construye un', highlight: 'futuro más seguro.', description: 'Impulsamos el desarrollo de personas y empresas mineras con formación de calidad, experiencia en terreno y compromiso con Atacama.', icon: HardHat, hours: '16–32', chips: ['Seguridad minera', 'Cursos certificados', 'Presencial y online'], quote: 'Hola, quiero cotizar capacitación en seguridad minera: LOTO, espacios confinados, altura o trabajos en caliente.' },
 { label: 'CURSO DESTACADO · 32 HORAS', title: 'Prevención de accidentes en', highlight: 'interior mina.', description: 'Fortalece la seguridad de tu equipo en minería subterránea: identificación de peligros, ventilación, fortificación y respuesta ante emergencias.', icon: Mountain, hours: '32', chips: ['Minería subterránea', 'Prevención', 'Seguridad en faena'], quote: 'Hola, quiero cotizar el curso "Prevención de Accidentes en Interior Mina" (32 horas).' },
 { label: 'CAPACITACIÓN A LA MEDIDA', title: 'Cada empresa es distinta.', highlight: 'Tu capacitación también.', description: 'Diseñamos cursos SENCE adaptados a tu faena y sus procesos. Acompañamos el cumplimiento normativo de DS 594 y DS 132.', icon: ShieldCheck, hours: 'A medida', chips: ['Cursos SENCE', 'DS 594 · DS 132', 'Tu empresa, tu programa'], quote: 'Hola, quiero cotizar cursos SENCE a la medida de mi empresa.' },
 { label: 'LIDERAZGO QUE TRANSFORMA', title: 'Mejores líderes.', highlight: 'Equipos más fuertes.', description: 'Desarrolla liderazgo para supervisores de faenas mineras (26 h) y habilidades de trabajo en equipo (28 h). Personas que inspiran y equipos que avanzan.', icon: UsersRound, hours: '26–28', chips: ['Liderazgo', 'Supervisión', 'Trabajo en equipo'], quote: 'Hola, quiero cotizar cursos de liderazgo para supervisores o trabajo en equipo.' },
 { label: 'PREPARADOS PARA ACTUAR', title: 'Conocimiento que protege.', highlight: 'Preparación que importa.', description: 'Primeros auxilios (16 h) y operación segura de calderas (20 h): herramientas prácticas para responder con confianza y prevenir riesgos.', icon: HeartPulse, hours: '16–20', chips: ['Primeros auxilios', 'Calderas', 'Prevención'], quote: 'Hola, quiero cotizar capacitación en primeros auxilios u operación de calderas.' },
 { label: 'COMPETENCIAS PARA CRECER', title: 'Nuevas herramientas.', highlight: 'Más oportunidades.', description: 'Potencia tus habilidades con Excel básico (22 h) e inglés intermedio laboral (40 h). Aprende a comunicarte mejor y hacer más eficiente tu trabajo.', icon: Sheet, hours: '22–40', chips: ['Excel básico', 'Inglés laboral', 'Desarrollo profesional'], quote: 'Hola, quiero cotizar cursos de Excel básico o inglés intermedio laboral.' },
];
export function HeroCarousel() {
 const [index, setIndex] = useState(0);
 const [playing, setPlaying] = useState(false);
 const [hovered, setHovered] = useState(false);
 const [ready, setReady] = useState(false);
 const touchStart = useRef<number | null>(null);
 useEffect(() => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); setPlaying(!media.matches); setReady(true); const onChange = () => { if (media.matches) setPlaying(false); }; media.addEventListener('change', onChange); return () => media.removeEventListener('change', onChange); }, []);
 useEffect(() => { if (!playing || hovered) return; const timer = setInterval(() => setIndex(i => (i + 1) % slides.length), 5500); return () => clearInterval(timer); }, [playing, hovered]);
 const go = (i: number) => { setPlaying(false); setIndex((i + slides.length) % slides.length); };
 const slide = slides[index] ?? slides[0]!;
 const Icon = slide.icon;
 return <section className="hero" aria-label="Ofertas de capacitación" aria-roledescription="carrusel" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setHovered(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false); }} onTouchStart={e => { touchStart.current = e.touches[0]?.clientX ?? null; }} onTouchEnd={e => { const end = e.changedTouches[0]?.clientX; if (touchStart.current !== null && end !== undefined && Math.abs(touchStart.current - end) > 50) go(index + (touchStart.current > end ? 1 : -1)); touchStart.current = null; }}>
 <div className="hero-contours" aria-hidden="true" /><div className="hero-mountains" aria-hidden="true" />
 <div className="container hero-inner"><div className="hero-copy" key={index}><span className="hero-label"><span />{slide.label}</span><h1>{slide.title} <em>{slide.highlight}</em></h1><p>{slide.description}</p><div className="hero-actions"><WhatsAppButton message={slide.quote}>Cotizar por WhatsApp</WhatsAppButton><a className="outline-button" href="#cursos">Ver cursos<ArrowRight size={17} /></a></div><div className="hero-chips">{slide.chips.map(chip => <span key={chip}><Check size={14} />{chip}</span>)}</div></div>
 <div className="hero-visual" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="icon-disc"><Icon size={150} strokeWidth={1.15} /><span>FORMACIÓN CON PROPÓSITO</span></div><div className="hours-badge"><Clock3 size={23} /><strong>{slide.hours}<small>{slide.hours === 'A medida' ? 'para tu empresa' : 'horas de formación'}</small></strong></div><div className="quality-badge"><ShieldCheck size={25} /><span><strong>Calidad certificada</strong><small>Compromiso con tu futuro</small></span></div><div className="hero-brand"><Brand /></div></div>
 <div className="carousel-bottom"><div className="slide-dots">{slides.map((s,i) => <button key={s.label} className={index === i ? 'active' : ''} aria-label={`Ir a oferta ${i+1}`} aria-current={index === i ? 'true' : undefined} onClick={() => go(i)} />)}<span>{String(index+1).padStart(2,'0')} <span>/ 06</span></span></div><span className="hero-location">FORMAMOS PERSONAS. FORTALECEMOS ATACAMA.</span><div className="carousel-arrows"><button aria-label="Oferta anterior" onClick={() => go(index-1)}><ChevronLeft size={18} /></button>{ready && <button aria-label={playing ? 'Pausar ofertas' : 'Reproducir ofertas'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>}<button aria-label="Oferta siguiente" onClick={() => go(index+1)}><ChevronRight size={18} /></button></div></div>
 </div></section>;
}
