// components/HeroBanner.jsx — animated horizontal promotional banner slider.
//
// Replaces the static hero in Home.jsx with a multi-slide banner. Every slide
// keeps the SAME horizontal layout: copy left / product image right — at every
// screen size, including 320px. The whole banner slides horizontally with smooth
// transitions, auto-advances, supports touch-swipe, pagination dots, and a
// subtle parallax/entrance animation on the image + text.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    eyebrow: 'Flagship Smartphones',
    title: 'Wave Pixel Pro',
    highlight: '108MP camera. All-day battery.',
    text: 'Capture studio-grade photos and stay unplugged with the Pixel Pro.',
    cta: 'Explore Pixel Pro',
    to: '/shop?category=Smartphones',
    image: '/images/hero.png',
    tag: 'Featured / 01',
  },
  {
    eyebrow: 'Performance Laptops',
    title: 'GamerX Beast 16',
    highlight: 'RTX 4060. 165Hz display.',
    text: 'A high-performance gaming laptop built for competitive play.',
    cta: 'Explore GamerX Beast',
    to: '/shop?category=Laptops',
    image: '/images/hero.png',
    tag: 'Featured / 02',
  },
  {
    eyebrow: 'Immersive Audio',
    title: 'OrbitSound Pro',
    highlight: 'Spatial audio. 40h battery.',
    text: 'Wireless over-ear headphones tuned for every genre.',
    cta: 'Explore OrbitSound Pro',
    to: '/shop?category=Audio',
    image: '/images/hero.png',
    tag: 'Featured / 03',
  },
  {
    eyebrow: 'Everyday Tablets',
    title: 'NovaTab Air',
    highlight: '11" display. Feather-light.',
    text: 'The lightest tablet for work, study, and streaming on the go.',
    cta: 'Explore NovaTab Air',
    to: '/shop?category=Tablets',
    image: '/images/hero.png',
    tag: 'Featured / 04',
  },
];

const AUTOPLAY_MS = 5200;

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [animating, setAnimating] = useState(false);

  const slide = SLIDES[current];

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setAnimating(true);
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  // Entrance animation on slide change
  useEffect(() => {
    if (!animating) return;
    const id = setTimeout(() => setAnimating(false), 420);
    return () => clearTimeout(id);
  }, [animating]);

  function goNext() {
    setAnimating(true);
    setCurrent((c) => (c + 1) % SLIDES.length);
  }

  function goPrev() {
    setAnimating(true);
    setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  }

  // Touch / mouse swipe support
  function handlePointerDown(e) {
    setDragX(e.clientX);
    setPaused(true);
  }
  function handlePointerMove(e) {
    if (dragX === 0) return;
    const dx = e.clientX - dragX;
    if (Math.abs(dx) > 40) {
      if (dx < 0) goNext();
      else goPrev();
      setDragX(0);
      setPaused(false);
    }
  }
  function handlePointerUp() {
    setDragX(0);
    setPaused(false);
  }

  return (
    <div
      className="hero-banner"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
    >
      <div
        className="hero-banner__track"
        style={{ transform: `translateX(calc(-${current * 100}%))` }}
      >
        {SLIDES.map((s, i) => (
          <section key={i} className="hero-banner__slide">
            <div className="hero-banner__content">
              <p className="eyebrow">{s.eyebrow}</p>
              <h1>
                {s.title} <span className="highlight">{s.highlight}</span>
              </h1>
              <p className="hero-subtext">{s.text}</p>
              <div className="hero-actions">
                <Link to={s.to} className="btn btn-primary">{s.cta}</Link>
                <button type="button" className="btn btn-outline" onClick={() => (window.dispatchEvent(new CustomEvent('zen:open')))}>
                  Ask ZEN
                </button>
              </div>
            </div>

            <div className="hero-banner__media">
              <img src={s.image} alt={s.title} className="hero-banner__image" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
              <span className="hero-banner__tag">{s.tag}</span>
            </div>
          </section>
        ))}
      </div>

      {/* Pagination dots */}
      <div className="hero-banner__dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`hero-banner__dot${i === current ? ' is-active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => { setAnimating(true); setCurrent(i); }}
          />
        ))}
      </div>

      {/* Prev / Next arrows */}
      <button type="button" className="hero-banner__nav hero-banner__nav--prev" aria-label="Previous slide" onClick={goPrev}>
        ‹
      </button>
      <button type="button" className="hero-banner__nav hero-banner__nav--next" aria-label="Next slide" onClick={goNext}>
        ›
      </button>
    </div>
  );
}