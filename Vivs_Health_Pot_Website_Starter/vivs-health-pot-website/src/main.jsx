import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowRight, Menu, X, Sprout, Egg, Bird, Wheat, Leaf, MessageCircle, MapPin, Instagram, Facebook } from "lucide-react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger);

const offerings = [
  { n: "01", title: "Chick production", text: "Chicks for customers looking to start or grow their poultry flocks.", tag: "CHICKS", icon: Bird, image: "https://images.unsplash.com/photo-1555852095-64e7428df0fa?auto=format&fit=crop&w=1200&q=85" },
  { n: "02", title: "Hatchery services", text: "Egg-setting and hatching services, including customer batch tracking and collection.", tag: "HATCHERY", icon: Egg, image: "https://images.unsplash.com/photo-1569288052389-dac9b01ac6f3?auto=format&fit=crop&w=1200&q=85" },
  { n: "03", title: "Broilers", text: "Broiler poultry production and sales.", tag: "POULTRY", icon: Bird, image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1200&q=85" },
  { n: "04", title: "Roadrunner chickens", text: "Indigenous and mixed Roadrunner poultry.", tag: "INDIGENOUS", icon: Sprout, image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1200&q=85" },
  { n: "05", title: "Fresh eggs", text: "Egg production and sales from the farm's laying flocks.", tag: "FRESH PRODUCE", icon: Egg, image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=1200&q=85" },
  { n: "06", title: "Horticulture", text: "Farm-grown horticultural produce, including tomatoes recorded in the farm sales book.", tag: "GROWN HERE", icon: Leaf, image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=1200&q=85" },
  { n: "07", title: "Livestock", text: "Goats and other livestock activities recorded by the farm.", tag: "LIVESTOCK", icon: Wheat, image: "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=1200&q=85" },
];

function Reveal({ children, className = "", delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: .8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, .8], [1, 0.25]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    let raf;
    const tick = (time) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".story-image").forEach((el) => {
        gsap.fromTo(el, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray(".line-reveal").forEach((el) => {
        gsap.fromTo(el, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
    });
    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const whatsapp = "https://wa.me/?text=" + encodeURIComponent("Hello Viv's Health Pot, I'd like to enquire about your farm products and services.");

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><Sprout size={19}/></span><span>VIV'S <b>HEALTH POT</b><small>FARM & PRODUCE</small></span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#story" onClick={closeMenu}>Our story</a><a href="#offerings" onClick={closeMenu}>What we offer</a><a href="#farm" onClick={closeMenu}>The farm</a><a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Make an enquiry <ArrowRight size={15}/></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero" id="home" ref={heroRef}>
        <motion.div className="hero-bg" style={{ y: imageY }} ref={imageRef}/>
        <motion.div className="hero-shade" style={{ opacity: heroOpacity }}/>
        <div className="hero-content">
          <motion.p className="eyebrow light" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>A Zimbabwean farm • Rooted in care</motion.p>
          <div className="hero-title-mask"><motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: .35, ease: [0.22, 1, 0.36, 1] }}>From our farm<br/><i>to your table.</i></motion.h1></div>
          <motion.p className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9, duration: .8 }}>Poultry, hatchery services, fresh eggs and farm-grown produce — from Viv's Health Pot.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}><a className="button button-light" href="#offerings">Explore what we offer <ArrowDown size={16}/></a><a className="text-link light-link" href={whatsapp} target="_blank" rel="noreferrer">Talk to the farm <ArrowRight size={16}/></a></motion.div>
        </div>
        <div className="hero-bottom"><span>FARMING WITH PURPOSE</span><span>01 — 07 / OUR OFFERINGS</span></div>
      </section>

      <section className="intro section-pad" id="story">
        <Reveal><p className="eyebrow">WELCOME TO VIV'S HEALTH POT</p></Reveal>
        <div className="intro-grid">
          <Reveal><h2 className="display">Good things<br/> <i>grow with care.</i></h2></Reveal>
          <Reveal delay={.15}><div className="intro-text"><p>We bring together poultry, hatchery work and farm-grown produce. Whether you're looking for chicks, need an egg-hatching service or want to enquire about fresh farm produce, we'd love to hear from you.</p><a className="text-link dark-link" href="#contact">Get to know the farm <ArrowRight size={16}/></a></div></Reveal>
        </div>
      </section>
      
      <section className="founder section-pad" id="viv">
        <div className="founder-photo-wrap">
          <img
            src="/viv-founder.jpg"
            alt="Viv wearing her Viv's Health Pot farm uniform"
            className="founder-photo"
            loading="lazy"
          />
          <span className="founder-photo-caption">
            THE FACE BEHIND THE FARM
          </span>
        </div>

        <div className="founder-copy">
          <Reveal>
            <p className="eyebrow">MEET VIV</p>

            <h2 className="display">
              A personal touch.<br />
              <i>A growing vision.</i>
            </h2>

            <p>
              Every farm has a story, and Viv's is one of care,
              hard work and a passion for growing. Get to know
              the person behind Viv's Health Pot and the work
              that brings the farm together.
            </p>

            <a className="text-link dark-link" href="#contact">
              Connect with the farm <ArrowRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>


      <section className="offerings section-pad" id="offerings">
        <div className="section-heading"><Reveal><p className="eyebrow">WHAT WE DO</p><h2 className="display">A farm with<br/><i>many roots.</i></h2></Reveal><Reveal delay={.15}><p className="section-note">Explore the farm's recorded products and activities. Availability and current pricing are confirmed directly with the team.</p></Reveal></div>
        <div className="offer-grid">
          {offerings.map((item, i) => {
            const Icon = item.icon;
            return <Reveal key={item.n} delay={(i % 2) * .08}><article className="offer-card">
              <div className="offer-photo"><img className="story-image" src={item.image} alt="" loading="lazy"/><span className="offer-number">{item.n}</span><span className="offer-icon"><Icon size={18}/></span></div>
              <div className="offer-info"><span className="offer-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p><a href={whatsapp} target="_blank" rel="noreferrer" className="card-link">Enquire <ArrowUpRightFallback/></a></div>
            </article></Reveal>;
          })}
        </div>
      </section>

      <section className="manifesto" id="farm">
        <div className="manifesto-image"/>
        <div className="manifesto-panel">
          <Reveal><p className="eyebrow light">THE WAY WE FARM</p><h2 className="display light-display">Grounded in<br/><i>the everyday.</i></h2><p className="manifesto-copy">From caring for flocks to tending crops, farming is a daily commitment. Viv's Health Pot brings its poultry and horticulture activities together under one growing farm story.</p><a className="button button-outline" href={whatsapp} target="_blank" rel="noreferrer">Ask us about availability <ArrowRight size={16}/></a></Reveal>
          <span className="manifesto-index">VHP / ZW</span>
        </div>
      </section>

      <section className="enquiry section-pad" id="contact">
        <Reveal><p className="eyebrow">LET'S TALK</p><h2 className="display">Looking for something<br/><i>from the farm?</i></h2><p className="enquiry-copy">Tell us what you need. Contact the team to ask about products, hatchery services, current availability and pricing.</p><a className="button button-dark" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Start a WhatsApp enquiry <ArrowRight size={16}/></a></Reveal>
      </section>

      <footer className="footer">
        <div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Sprout size={19}/></span><span>VIV'S <b>HEALTH POT</b><small>FARM & PRODUCE</small></span></a><p>From our farm<br/><i>to your table.</i></p><a className="back-top" href="#home">Back to top ↑</a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Viv's Health Pot</span><span>Zimbabwe</span><span>Made with care.</span></div>
      </footer>
    </main>
  );
}

function ArrowUpRightFallback() { return <ArrowRight size={15}/>; }

createRoot(document.getElementById("root")).render(<App/>);
