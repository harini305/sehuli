'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const spaces = [
  { name: 'Nine restful rooms', text: 'Double or twin beds, private ensuites, air conditioning and filtered water.', image: '/images/room-double-optimized.webp', alt: 'A bright double room at Sehuli' },
  { name: 'Rooftop yoga deck', text: 'Move, meditate and gather above the Pererenan rice fields.', image: '/images/yoga-optimized.webp', alt: 'The stairs to Sehuli’s rooftop yoga deck' },
  { name: 'A table for everyone', text: 'Breakfast each morning, with lunch and dinner tailored to your retreat.', image: '/images/dining-optimized.webp', alt: 'Sehuli’s outdoor dining table set for a group' },
];

const retreatOptions = ['Yoga classes', 'Surf experiences', 'Balinese massages', 'Sacred ceremonies', 'Ubud day trip', 'Airport transfers'];

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;
}

export default function Home() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSpace, setActiveSpace] = useState(0);
  const [nights, setNights] = useState(5);
  const [guests, setGuests] = useState(12);
  const [selected, setSelected] = useState(['Yoga classes', 'Balinese massages']);
  const [lightbox, setLightbox] = useState(null);

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    gsap.from('.hero-line > span', { yPercent: 110, duration: 1.1, stagger: 0.12, ease: 'power4.out' });
    gsap.from('.hero-bottom > *', { y: 20, opacity: 0, duration: 0.8, delay: 0.65, stagger: 0.1, ease: 'power3.out' });

    const imageSelector = '.intro-photos > *, .space-image, .story-photo, .retreat-photo, .gallery-frame, .connect-photo';
    const revealSection = (section) => {
      const text = section.querySelectorAll('[data-reveal] > *');
      const images = section.querySelectorAll(imageSelector);
      gsap.to(text, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(images, {
        clipPath: 'inset(0 0 0% 0)',
        duration: section.id === 'gallery' ? 0.7 : 0.85,
        stagger: section.id === 'gallery' ? 0 : 0.06,
        ease: 'power3.out',
        overwrite: 'auto',
        onComplete: () => gsap.set(images, { clearProps: 'clipPath' }),
      });
    };

    gsap.utils.toArray('main > section:not(.hero)').forEach((section) => {
      gsap.set(section.querySelectorAll('[data-reveal] > *'), { y: 28, opacity: 0 });
      gsap.utils.toArray(section.querySelectorAll(imageSelector)).forEach((image, index) => {
        gsap.set(image, { clipPath: index % 2 === 0 ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)' });
      });
      ScrollTrigger.create({ trigger: section, start: 'top 92%', once: true, onEnter: () => revealSection(section) });
    });

    const onNavigate = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const section = document.querySelector(link.getAttribute('href'));
      if (section && !section.classList.contains('hero')) window.setTimeout(() => revealSection(section), 40);
    };
    document.addEventListener('click', onNavigate);

    gsap.utils.toArray('.gallery-frame').forEach((frame, index) => {
      const distance = index % 2 === 0 ? 8 : 6;
      gsap.fromTo(frame.querySelector('img'),
        { yPercent: -distance, scale: 1.22 },
        {
          yPercent: distance,
          scale: 1.22,
          ease: 'none',
          force3D: true,
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        }
      );
    });
    gsap.to('.hero-media', { scale: 1.035, duration: 12, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    return () => document.removeEventListener('click', onNavigate);
  }, { scope: root });

  useEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const onKey = (event) => {
      if (event.key === 'Escape') { setMenuOpen(false); setLightbox(null); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || lightbox ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, lightbox]);

  const closeMenu = () => setMenuOpen(false);
  const toggleOption = (option) => setSelected((current) => current.includes(option) ? current.filter((item) => item !== option) : [...current, option]);
  const enquiry = `mailto:info@sehuliliving.com?subject=${encodeURIComponent(`Retreat enquiry: ${nights} nights for ${guests} guests`)}&body=${encodeURIComponent(`Hello Sehuli,\n\nI would like to plan a ${nights}-night retreat for ${guests} guests.\n\nExperiences: ${selected.length ? selected.join(', ') : 'Please help me choose'}.\n\nPlease share availability and next steps.\n`)}`;

  return (
    <main ref={root}>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Sehuli home" onClick={closeMenu}>
          <Image src="/images/sehuli-logo-optimized.png" width="897" height="250" alt="Sehuli" priority />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#stay">Stay</a><a href="#story">Our story</a><a href="#retreat">Retreats</a><a href="#gallery">Gallery</a>
        </nav>
        <a className="header-cta" href="#connect">Plan your stay <Arrow /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu">{menuOpen ? 'Close' : 'Menu'}<span /></button>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          <a href="#stay" onClick={closeMenu}>Stay</a><a href="#story" onClick={closeMenu}>Our story</a><a href="#retreat" onClick={closeMenu}>Retreats</a><a href="#gallery" onClick={closeMenu}>Gallery</a><a href="#connect" onClick={closeMenu}>Plan your stay</a>
        </nav>
      </div>

      <section className="hero" id="top" aria-label="Sehuli in Pererenan">
        <div className="hero-media"><video autoPlay muted loop playsInline poster="/images/hero-poster-optimized.webp" aria-label="A drone view of Sehuli’s bamboo pavilion and pool"><source src="/video/sehuli-hero-optimized.mp4" type="video/mp4" /></video></div>
        <div className="hero-shade" />
        <h1><span className="hero-line"><span>Pererenan,</span></span><span className="hero-line second"><span>at your pace</span></span></h1>
        <div className="hero-bottom"><p>A cosy retreat home for ocean mornings, rice-field yoga and unhurried time together.</p></div>
      </section>

      <section className="intro section-pad" id="stay">
        <div className="intro-copy" data-reveal><h2>Room to simply be</h2><p>Tucked along a quiet road in the heart of Pererenan, Sehuli brings surf, yoga and wellness into one easygoing home.</p><p>Come for a peaceful solo escape, or bring your people and make the whole place yours.</p></div>
        <div className="intro-photos" data-reveal><button onClick={() => setLightbox('/images/pool-optimized.webp')} aria-label="View the Sehuli pool photograph"><Image src="/images/pool-optimized.webp" alt="Loungers around the pool at Sehuli" fill sizes="(max-width: 800px) 90vw, 42vw" /></button><div className="intro-detail"><Image src="/images/lounge-optimized.webp" alt="A relaxed lounge looking towards tropical greenery" fill sizes="28vw" /></div></div>
        <div className="room-facts" data-reveal><div><strong>9</strong><span>spacious rooms</span></div><div><strong>18</strong><span>retreat guests</span></div><div><strong>2</strong><span>bed configurations</span></div></div>
      </section>

      <section className="spaces section-pad" aria-labelledby="spaces-title">
        <div className="section-heading" data-reveal><h2 id="spaces-title">Made for real life</h2><p>Everything you need is already here, from restful bedrooms to shared meals under the Bali sky.</p></div>
        <div className="space-explorer" data-reveal>
          <div className="space-image"><Image key={spaces[activeSpace].image} src={spaces[activeSpace].image} alt={spaces[activeSpace].alt} fill sizes="(max-width: 800px) 100vw, 58vw" /></div>
          <div className="space-list">{spaces.map((space, index) => <button key={space.name} className={index === activeSpace ? 'active' : ''} onClick={() => setActiveSpace(index)} onMouseEnter={() => setActiveSpace(index)} aria-pressed={index === activeSpace}><span><strong>{space.name}</strong><small>{space.text}</small></span><Arrow /></button>)}</div>
        </div>
      </section>

      <section className="story section-pad" id="story">
        <div className="story-photo" data-reveal><Image src="/images/family-optimized.webp" alt="Nicole, Rudi, Rhame and the Sehuli family" fill sizes="(max-width: 800px) 100vw, 55vw" /></div>
        <div className="story-copy" data-reveal><h2>A family shaped by the sea</h2><p>Sehuli began when Nicole and her son Rhame moved from Canada to Bali and met Rudi, a surf instructor from Sumatra. Shared weekends in the water grew into a family.</p><p>Nicole’s calling to hold space for transformation met Rudi’s dream of an authentic surf camp. Sehuli is where those two visions meet: a living community grounded in connection, sustainability and soulful living.</p><a className="text-link" href="#retreat">Bring your retreat here <Arrow /></a></div>
      </section>

      <section className="gallery" id="gallery" aria-label="Life at Sehuli">
        {[['/images/surf-optimized.webp', 'Ocean mornings with Rudi’s surf guidance'], ['/images/food-optimized.webp', 'Fresh food, made for sharing'], ['/images/retreat-space-optimized.webp', 'Your own corner of Bali']].map(([src, caption]) => <button className="gallery-frame" key={src} onClick={() => setLightbox(src)} aria-label={`Enlarge photograph: ${caption}`}><Image src={src} alt={caption} fill sizes="100vw" /><span>{caption}</span></button>)}
      </section>

      <section className="retreat section-pad" id="retreat">
        <div className="retreat-intro" data-reveal><h2>Your retreat, your way</h2><p>Shape a first idea for your gathering. We’ll take care of the rooms, nourishing meals and the details that let you focus on your guests.</p><div className="retreat-photo"><Image src="/images/retreat-room-optimized.webp" alt="A spacious Sehuli retreat bedroom" fill sizes="(max-width: 800px) 100vw, 38vw" /></div><blockquote>“A truly authentic, peaceful slice of Bali in the heart of everything you need.”<cite>Kirsty, Murni Retreats</cite></blockquote></div>
        <form className="retreat-builder" data-reveal onSubmit={(event) => { event.preventDefault(); window.location.href = enquiry; }}>
          <div className="stepper-row"><label>Nights</label><div className="stepper"><button type="button" onClick={() => setNights(Math.max(2, nights - 1))} aria-label="One fewer night">−</button><output>{nights}</output><button type="button" onClick={() => setNights(Math.min(21, nights + 1))} aria-label="One more night">+</button></div></div>
          <div className="stepper-row"><label>Guests</label><div className="stepper"><button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} aria-label="One fewer guest">−</button><output>{guests}</output><button type="button" onClick={() => setGuests(Math.min(18, guests + 1))} aria-label="One more guest">+</button></div></div>
          <fieldset><legend>Add to your retreat</legend><div className="option-grid">{retreatOptions.map((option) => <label key={option} className={selected.includes(option) ? 'selected' : ''}><input type="checkbox" checked={selected.includes(option)} onChange={() => toggleOption(option)} /><span>{option}</span></label>)}</div></fieldset>
          <div className="enquiry-summary"><p><strong>{nights} nights, {guests} guests</strong><span>{selected.length} experiences selected</span></p><button className="button dark" type="submit">Compose enquiry <Arrow /></button></div>
        </form>
      </section>

      <section className="connect" id="connect">
        <div className="connect-photo"><Image src="/images/retreat-space-optimized.webp" alt="Sehuli’s peaceful retreat venue in Pererenan" fill sizes="100vw" /></div>
        <div className="connect-card" data-reveal><h2>Come and feel at home</h2><p>Jl. Dalem Penataran No.7A<br />Pererenan, Canggu, Bali 80351</p><a href="mailto:info@sehuliliving.com">info@sehuliliving.com</a><a href="tel:+6287861378989">+62 878 6137 8989</a><a className="button dark" href={enquiry}>Plan your stay <Arrow /></a></div>
      </section>

      <footer><a href="#top" className="footer-brand">sehuli</a><p>Your cosy retreat space in the heart of Pererenan.</p><nav aria-label="Footer navigation"><a href="#stay">Stay</a><a href="#story">Story</a><a href="#retreat">Retreats</a><a href="#connect">Contact</a></nav><small>© {new Date().getFullYear()} Sehuli Living</small></footer>

      {lightbox && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph preview" onClick={() => setLightbox(null)}><button onClick={() => setLightbox(null)} aria-label="Close photograph">Close</button><div onClick={(event) => event.stopPropagation()}><Image src={lightbox} alt="Sehuli photograph enlarged" fill sizes="95vw" /></div></div>}
    </main>
  );
}
