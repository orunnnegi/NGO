import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleUserRound,
  Copy,
  HeartHandshake,
  Home,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  QrCode,
  ShieldCheck,
  Sparkles,
  Target,
  Utensils,
  UsersRound,
  X,
  Youtube,
  Zap,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import logo from '@/assets/images/logo/image.png';
import realCommonArea from '@/assets/images/real/common-area.jpg';
import realMeal from '@/assets/images/real/meal.jpg';
import realKitchen from '@/assets/images/real/kitchen.jpg';
import realCourtyard from '@/assets/images/real/courtyard.jpg';
import realExterior from '@/assets/images/real/ashram-exterior.jpg';
import realExpansion from '@/assets/images/real/expansion-area.jpg';
import realFounder from '@/assets/images/real/founder.jpg';
import realRoom1 from '@/assets/images/real/room-1.jpg';
import realRoom2 from '@/assets/images/real/room-2.jpg';
import realRoom3 from '@/assets/images/real/room-3.jpg';
import realRoom4 from '@/assets/images/real/room-4.jpg';
import realRoom5 from '@/assets/images/real/room-5.jpg';
import realResidentPortrait from '@/assets/images/real/resident-portrait.jpg';
import realResidentYellowKurta from '@/assets/images/real/resident-yellow-kurta.jpg';
import realResidentElderMaroon from '@/assets/images/real/resident-elder-maroon.jpg';
import realResidentGroup from '@/assets/images/real/resident-group.jpg';
import realResidentPlaid from '@/assets/images/real/resident-plaid.jpg';
import realResidentDining from '@/assets/images/real/resident-dining.jpg';

const photos = {
  hero: realCommonArea,
  meal: realMeal,
  dining: realKitchen,
  hands: 'https://images.pexels.com/photos/4427640/pexels-photo-4427640.jpeg?auto=compress&cs=tinysrgb&h=800&w=1000',
  couple: 'https://images.pexels.com/photos/18749248/pexels-photo-18749248.jpeg?auto=compress&cs=tinysrgb&h=800&w=1000',
  yoga: 'https://images.pexels.com/photos/8436479/pexels-photo-8436479.jpeg?auto=compress&cs=tinysrgb&h=800&w=1000',
  stretch: 'https://images.pexels.com/photos/7551627/pexels-photo-7551627.jpeg?auto=compress&cs=tinysrgb&h=800&w=1000',
  embrace: 'https://images.pexels.com/photos/8972266/pexels-photo-8972266.jpeg?auto=compress&cs=tinysrgb&h=800&w=1000',
};

type Service = {
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
  images: { src: string; alt: string; fit?: 'cover' | 'contain' }[];
  tint: string;
};

const services: Service[] = [
  {
    number: '01',
    title: 'Nutritious Food',
    description: 'Healthy and hygienic meals are prepared with love and care every day.',
    icon: <Utensils size={22} strokeWidth={1.5} />,
    images: [
      { src: photos.meal, alt: 'A meal served with care at Sanjog Foundation Ashram' },
      { src: photos.dining, alt: 'The ashram kitchen where meals are prepared' },
      { src: realResidentDining, alt: 'A resident enjoying a meal', fit: 'contain' },
    ],
    tint: 'sage',
  },
  {
    number: '02',
    title: 'Comfortable Accommodation',
    description: 'Clean, safe and peaceful rooms that feel like home.',
    icon: <Home size={22} strokeWidth={1.5} />,
    images: [
      { src: realExterior, alt: 'Sanjog Foundation Ashram building' },
      { src: realRoom1, alt: 'A resident room at the ashram' },
      { src: realRoom2, alt: 'A resident room at the ashram' },
    ],
    tint: 'peach',
  },
  {
    number: '03',
    title: 'Medical Facilities',
    description: 'Regular health checkups, medical care and emergency support.',
    icon: <ShieldCheck size={22} strokeWidth={1.5} />,
    images: [
      { src: photos.stretch, alt: 'A routine health checkup at the ashram' },
      { src: realResidentElderMaroon, alt: 'A resident of Sanjog Foundation Ashram' },
      { src: photos.hands, alt: 'A reassuring healthcare moment' },
    ],
    tint: 'lavender',
  },
  {
    number: '04',
    title: 'Emotional Support',
    description: 'Companionship, care and meaningful conversations every step of the way.',
    icon: <HeartHandshake size={22} strokeWidth={1.5} />,
    images: [
      { src: photos.embrace, alt: 'Two residents sharing a warm embrace' },
      { src: photos.couple, alt: 'Companionship in a peaceful home' },
      { src: realResidentGroup, alt: 'Residents spending time together' },
    ],
    tint: 'gold',
  },
];

const galleryImages = [
  { src: realCommonArea, alt: 'A resident of Sanjog Foundation Ashram' },
  { src: realMeal, alt: 'A meal served with care at the ashram' },
  { src: realExterior, alt: 'Sanjog Foundation Ashram building' },
  { src: realKitchen, alt: 'The ashram kitchen' },
  { src: realCourtyard, alt: 'The courtyard at Sanjog Foundation Ashram' },
  { src: realExpansion, alt: 'Our new wing being built to welcome more residents' },
  { src: realFounder, alt: 'Founder of Sanjog Foundation Ashram' },
  { src: realRoom3, alt: 'A resident room at the ashram' },
  { src: realRoom4, alt: 'A resident room at the ashram' },
  { src: realRoom5, alt: 'A shared resident room at the ashram' },
  { src: photos.yoga, alt: 'A gentle wellness practice with residents' },
  { src: realResidentPortrait, alt: 'A resident of Sanjog Foundation Ashram' },
  { src: realResidentYellowKurta, alt: 'A resident of Sanjog Foundation Ashram' },
  { src: realResidentElderMaroon, alt: 'A resident of Sanjog Foundation Ashram' },
  { src: realResidentGroup, alt: 'Residents spending time together' },
  { src: realResidentPlaid, alt: 'A resident of Sanjog Foundation Ashram' },
  { src: realResidentDining, alt: 'A resident enjoying a meal' },
];

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Volunteer', id: 'volunteer' },
  { label: 'Donate', id: 'donate' },
  { label: 'Contact', id: 'contact' },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`section-label ${light ? 'section-label-light' : ''}`}>
      <Leaf size={16} strokeWidth={1.4} />
      <span>{children}</span>
      <Leaf size={16} strokeWidth={1.4} className="leaf-flipped" />
    </div>
  );
}

function PhoneActions({ number }: { number: string }) {
  return (
    <div className="phone-row">
      <strong>{number}</strong>
      <div className="phone-actions">
        <a href={`tel:+91${number}`} aria-label={`Call ${number}`}><Phone size={14} /> Call</a>
        <a href={`https://wa.me/91${number}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${number}`}><MessageCircle size={14} /> WhatsApp</a>
      </div>
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="nav-inner container">
        <button className="brand" onClick={() => scrollToSection('home')} aria-label="Return to home">
          <img src={logo} alt="Sanjog Foundation Ashram logo" />
          <span className="brand-text"><b>Sanjog</b><small>FOUNDATION (REGD.) ASHRAM</small></span>
        </button>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {navItems.map((item) => <button key={item.id} onClick={() => { scrollToSection(item.id); setMenuOpen(false); }}>{item.label}</button>)}
        </nav>
        <button className="nav-donate" onClick={() => scrollToSection('donate')}>Donate Now <ArrowUpRight size={16} /></button>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-wash wash-one" />
      <div className="hero-wash wash-two" />
      <div className="container hero-grid">
        <div className="hero-copy reveal-up">
          <p className="script-kicker">A Home of</p>
          <h1>Love, <span>Dignity</span> &amp; <em>Togetherness</em></h1>
          <p className="hero-description">At Sanjog Foundation (Regd.) Ashram, we care for the needy, destitute and underprivileged with respect, compassion and love. Together, we build a family.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => scrollToSection('services')}>Our Services <ArrowUpRight size={17} /></button>
            <button className="button button-outline" onClick={() => scrollToSection('contact')}><Phone size={16} /> Contact Us</button>
          </div>
          <div className="hero-note"><span className="dot" /> A safe home. A caring family. A life of dignity.</div>
        </div>
        <div className="hero-visual reveal-right">
          <div className="hero-brush" />
          <div className="hero-image-frame"><img src={photos.hero} alt="A resident of Sanjog Foundation Ashram" /></div>
          <div className="hero-stamp"><HeartHandshake size={19} /><span>Care<br /><b>with heart</b></span></div>
          <div className="hero-floating-note">Since<br /><strong>2025</strong></div>
        </div>
      </div>
      <div className="scroll-cue"><span>Scroll to explore</span><ChevronDown size={17} /></div>
    </section>
  );
}

function QuickActions() {
  const actions = [
    { icon: <HeartHandshake />, title: 'Contact for Volunteering & Donations', text: "Your time, support and kindness can bring a big change in someone's life." },
    { icon: <UsersRound />, title: 'Volunteer With Us', text: 'Be a part of our mission and help those in need.' },
    { icon: <Zap />, title: 'Support Us', text: 'Every contribution makes a difference.' },
  ];
  return <section className="quick-strip"><div className="container quick-grid">{actions.map((action, index) => <button key={action.title} className="quick-action" onClick={() => scrollToSection(index === 1 ? 'volunteer' : index === 2 ? 'donate' : 'contact')}><span className="quick-icon">{action.icon}</span><span><b>{action.title}</b><small>{action.text}</small></span><ArrowUpRight className="quick-arrow" size={17} /></button>)}</div></section>;
}

function ServiceSection({ service, index }: { service: Service; index: number }) {
  const reversed = index % 2 === 1;
  return (
    <article className={`service-row ${reversed ? 'service-reversed' : ''} tint-${service.tint}`}>
      <div className="service-copy reveal-up">
        <div className="service-number">{service.number}</div>
        <div className="service-icon">{service.icon}</div>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <span className="service-rule" />
        <span className="service-caption">Thoughtful care, every day</span>
      </div>
      <div className="service-collage reveal-right">
        <div className="collage-large"><img src={service.images[0].src} alt={service.images[0].alt} loading="lazy" style={{ objectFit: service.images[0].fit ?? 'cover' }} /></div>
        <div className="collage-small collage-small-one"><img src={service.images[1].src} alt={service.images[1].alt} loading="lazy" style={{ objectFit: service.images[1].fit ?? 'cover' }} /></div>
        <div className="collage-small collage-small-two"><img src={service.images[2].src} alt={service.images[2].alt} loading="lazy" style={{ objectFit: service.images[2].fit ?? 'cover' }} /></div>
        <div className="collage-spark"><Sparkles size={14} /></div>
      </div>
    </article>
  );
}

function Services() {
  return <section id="services" className="services section-shell"><div className="container section-heading centered"><SectionLabel>What we offer</SectionLabel><h2>Our Services</h2><p>We provide everything our residents need to live a healthy, happy and peaceful life.</p></div><div className="container service-list">{services.map((service, index) => <ServiceSection key={service.number} service={service} index={index} />)}</div></section>;
}

function Gallery({ onOpen }: { onOpen: (index: number) => void }) {
  const loop = [...galleryImages, ...galleryImages];
  return (
    <section id="gallery" className="gallery section-shell">
      <div className="container section-heading centered"><SectionLabel>Our Gallery</SectionLabel><h2>Moments of <em>Happiness</em></h2><p>The small, beautiful moments that make a house feel like home.</p></div>
      <div className="gallery-marquee">
        <div className="gallery-track">
          {loop.map((image, index) => {
            const originalIndex = index % galleryImages.length;
            return (
              <button className={`gallery-item gallery-item-${originalIndex % 4}`} key={image.src + index} onClick={() => onOpen(originalIndex)} aria-label={`Open image: ${image.alt}`}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <span className="gallery-view"><ArrowUpRight size={17} /></span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="gallery-hint">Hover to pause &middot; tap a moment to view it</p>
    </section>
  );
}

function Journey() {
  const milestones = [
    { icon: <CircleUserRound />, title: 'Our Vision', text: 'To create a safe, loving and dignified home where every person can live with respect, peace and care.', image: realFounder },
    { icon: <UsersRound />, title: 'Growing Community', text: 'With the support of kind hearts, our family is growing stronger every day. Together, we create a more beautiful bond.', image: realExpansion },
    { icon: <Target />, title: 'Our Mission', text: 'To provide food, shelter, healthcare and emotional support while promoting an active and joyful life for everyone in our care.', image: realResidentGroup },
  ];
  return <section className="journey section-shell"><div className="journey-leaf"><Leaf size={150} /></div><div className="container section-heading centered"><SectionLabel>Our story</SectionLabel><h2>Our Journey</h2><p>Every day is a new chapter in a home built together.</p></div><div className="container journey-grid">{milestones.map((item, index) => <div className={`journey-card journey-card-${index}`} key={item.title}><div className="journey-icon">{item.icon}</div><span className="journey-step">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p><img src={item.image} alt={item.title} loading="lazy" /></div>)}</div></section>;
}

function Volunteer() {
  return <section id="volunteer" className="volunteer section-shell"><div className="volunteer-image"><img src={realCommonArea} alt="A resident of Sanjog Foundation Ashram" loading="lazy" /><div className="volunteer-badge"><HeartHandshake size={20} /><span>Kindness<br /><b>in action</b></span></div></div><div className="volunteer-copy"><SectionLabel>Come be a part</SectionLabel><h2>Be the Reason<br /><em>Someone Smiles</em> Today</h2><p>Your time, compassion and kindness can bring happiness to someone's life.</p><button className="button button-accent" onClick={() => scrollToSection('contact')}>Become a Volunteer <ArrowUpRight size={17} /></button><button className="text-link" onClick={() => scrollToSection('contact')}>Contact Us <ArrowRight size={16} /></button><div className="help-list"><b>How you can help</b><div><span><Check size={14} /> Spend time with residents</span><span><Check size={14} /> Support activities</span><span><Check size={14} /> Help with events</span><span><Check size={14} /> Share skills &amp; knowledge</span></div></div></div></section>;
}

function Donation() {
  const upi = 'Getepay.gvi.SB0376525@axisbank';
  const upiLink = `upi://pay?pa=${upi}&pn=${encodeURIComponent('Sanjog Foundation Ashram')}&cu=INR`;
  const [copied, setCopied] = useState(false);
  const copyUpi = async () => { await navigator.clipboard?.writeText(upi); setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  return <section id="donate" className="donation section-shell"><div className="donation-wash wash-three" /><div className="container section-heading centered"><SectionLabel>Give with trust</SectionLabel><h2>Support Our <em>Mission</em></h2><p>Your donation can help provide food, care, companionship and happiness to many people in need.</p></div><div className="container donation-grid"><div className="qr-panel"><div className="qr-header"><QrCode size={20} /><span>Scan &amp; Pay (GPay)</span></div><div className="qr-placeholder"><QRCodeSVG value={upiLink} size={176} bgColor="#fffdf8" fgColor="#173d2a" level="M" /></div><p>Scan this QR code using Google Pay</p></div><div className="upi-panel"><div className="upi-sun"><Sparkles size={18} /></div><span className="mini-label">UPI ID</span><h3>Simple. Direct.<br /><em>Meaningful.</em></h3><p>You can also pay using our UPI ID.</p><div className="upi-box"><span>{upi}</span><button onClick={copyUpi} aria-label="Copy UPI ID">{copied ? <Check size={17} /> : <Copy size={17} />} {copied ? 'Copied' : 'Copy UPI ID'}</button></div></div></div><p className="donation-note">Every contribution, big or small, creates a big change. <HeartHandshake size={17} /></p></section>;
}

function Contact() {
  // TODO: verify/replace with the official profile URLs once confirmed
  const social = [
    { name: 'Instagram', handle: 'sanjogaaka', icon: <Instagram />, url: 'https://instagram.com/sanjogaaka' },
    { name: 'YouTube', handle: 'sanjog-b8d', icon: <Youtube />, url: 'https://youtube.com/@sanjog-b8d' },
    { name: 'Facebook', handle: 'Sanjog Aaka', icon: <UsersRound />, url: 'https://facebook.com/sanjogaaka' },
  ];
  return <section id="contact" className="contact section-shell"><div className="contact-botanical"><Leaf size={180} /></div><div className="container section-heading centered"><SectionLabel>We are here</SectionLabel><h2>Get In <em>Touch</em></h2><p>We'd love to hear from you!</p></div><div className="container socials">{social.map((item) => <a className="social-card" key={item.name} href={item.url} target="_blank" rel="noreferrer" title="Placeholder link — verify official profile URL" aria-label={`${item.name} ${item.handle}`}>{item.icon}<span><b>{item.name}</b><small>{item.handle}</small></span><ArrowUpRight size={17} /></a>)}</div><div className="container contact-grid"><div className="contact-card phones-card"><span className="mini-label">Talk to us</span><PhoneActions number="7351888003" /><PhoneActions number="7983339163" /></div><div className="contact-card email-card"><span className="mini-label">Email us</span><a href="mailto:sanjogaaaa@gmail.com" className="email-link"><Mail size={18} /><span>sanjogaaaa@gmail.com</span></a><span className="mini-label location-label">Our location</span><p className="location-text"><MapPin size={18} /> Raipur Road, Jhibrani, Thano,<br /> Kotimay Chak, Uttarakhand 248143</p><a className="map-button" href="https://maps.app.goo.gl/ATRDSZsYFsrviquU7" target="_blank" rel="noreferrer">View Location on Google Maps <ArrowUpRight size={16} /></a></div></div></section>;
}

function Footer() {
  return <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><div className="footer-logo"><img src={logo} alt="Sanjog Foundation Ashram logo" /><span>Sanjog</span></div><p>A home built on love, dignity<br />and togetherness.</p></div><div><h4>Quick Links</h4><div className="footer-links">{navItems.map((item) => <button key={item.id} onClick={() => scrollToSection(item.id)}>{item.label}</button>)}</div></div><div><h4>Contact</h4><a href="tel:+917351888003">7351888003</a><a href="tel:+917983339163">7983339163</a><a href="mailto:sanjogaaaa@gmail.com">sanjogaaaa@gmail.com</a></div><div><h4>Location</h4><p>Raipur Road, Jhibrani,<br />Thano, Kotimay Chak,<br />Uttarakhand 248143</p></div></div><div className="container footer-bottom"><span>© 2026 Sanjog Foundation (Regd.) Ashram. All Rights Reserved.</span><span className="footer-motto">Made with care <HeartHandshake size={14} /></span></div></footer>;
}

function Lightbox({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (index: number) => void }) {
  const image = galleryImages[index];
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange((index + 1) % galleryImages.length);
      if (event.key === 'ArrowLeft') onChange((index - 1 + galleryImages.length) % galleryImages.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeyDown); };
  }, [index, onChange, onClose]);
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={onClose}><button className="lightbox-close" onClick={onClose} aria-label="Close image viewer"><X /></button><button className="lightbox-nav lightbox-prev" onClick={(event) => { event.stopPropagation(); onChange((index - 1 + galleryImages.length) % galleryImages.length); }} aria-label="Previous image"><ArrowLeft /></button><img src={image.src} alt={image.alt} onClick={(event) => event.stopPropagation()} /><button className="lightbox-nav lightbox-next" onClick={(event) => { event.stopPropagation(); onChange((index + 1) % galleryImages.length); }} aria-label="Next image"><ArrowRight /></button><p>{image.alt}</p></div>;
}

function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  return <><Navbar /><main><Hero /><QuickActions /><Journey /><Services /><Gallery onOpen={setLightboxIndex} /><Volunteer /><Donation /><Contact /></main><Footer />{lightboxIndex !== null && <Lightbox index={lightboxIndex} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex} />}</>;
}

export default App;
