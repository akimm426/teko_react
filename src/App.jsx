import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import "./App.css";

const CLIENTS = [
  { label:"M",  bg:"#1a1a2e" },
  { label:"DB", bg:"#2563eb" },
  { label:"D",  bg:"#f59e0b", color:"#000" },
  { label:"CF", bg:"#ec4899" },
  { label:"A",  bg:"#8b5cf6" },
  { label:"S",  bg:"#10b981" },
  { label:"K",  bg:"#ef4444" },
  { label:"J",  bg:"#0ea5e9" },
  { label:"BW", bg:"#1a1a2e" },
];

const WORKS = [
  { hue:30,  badge:"53x",   badgeColor:"#FF8A1F" },
  { hue:200 }, { hue:0 },
  { hue:280, badge:"10.5x", badgeColor:"#A855F7" },
  { hue:50 }, { hue:340 }, { hue:160 }, { hue:240 },
];

const TESTIMONIALS = [
  [
    { initials:"DL", bg:"#3B82F6", name:"Dan Lambert",     meta:"36M subscribers", quote:"TEKO has helped my team create some of our most viral thumbnails. There's no one out there quite like him." },
    { initials:"CF", bg:"#F97316", name:"Calfreezy",       meta:"4.5M subscribers", quote:"Great direction and takes feedback well!" },
  ],
  [
    { initials:"MB", bg:"#8B5CF6", name:"Matthew Beem",    meta:"7.5M subscribers", quote:"10/10: Amazing to work with, great communication and amazing skills to bring any thumbnail concept to life!" },
    { initials:"JD", bg:"#EC4899", name:"Jay Donut",       meta:"675K subscribers", quote:"I've always been amazed by TEKO's Photoshop skills — captures an entire story in a single image." },
  ],
  [
    { initials:"BW", bg:"#10B981", name:"Brandon William", meta:"2.5M subscribers", quote:"TEKO is the man! Last-minute edits done overnight. Highly recommend." },
    { initials:"DD", bg:"#F59E0B", name:"Drew Dirksen",    meta:"3.1M subscribers", quote:"Great work and quick turn around!!" },
  ],
];

const FAQS = [
  { q:"What info do you need to create a thumbnail?",   a:"A working title, what the video is about, and a rough preview of the intro. Reference thumbnails you love (or hate) help a lot too." },
  { q:"Do you offer package deals or retainers?",        a:"Yes — monthly retainers are available for creators who need consistent thumbnails. DM me for rates." },
  { q:"How long does a thumbnail take?",                 a:"Usually 24–48 hours from brief to first draft. Rush delivery is possible." },
  { q:"Can you redesign old thumbnails?",                a:"Yes — I love giving older videos a second life with a fresh thumbnail." },
  { q:"Are you able to help with A/B testing?",          a:"Absolutely. I'll deliver multiple variants so you can test what works best." },
  { q:"Who designs the thumbnails?",                     a:"Me, personally. Every single one. No outsourcing, ever." },
];

const inView = {
  initial:    { opacity:0, y:32 },
  whileInView:{ opacity:1, y:0 },
  viewport:   { once:true, margin:"-80px" },
  transition: { duration:0.7, ease:[0.25,0.46,0.45,0.94] },
};

/* Navbar — плоский, без скруглённого контейнера */
function Navbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ opacity:0, y:-16 }}
      animate={{ opacity:1, y:0 }}
      transition={{ duration:0.5 }}
    >
      <a href="#" className="logo">TEKO</a>
      <ul className="nav-links">
        {["Work","Labs","Resources","About"].map(l => (
          <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
        ))}
      </ul>
      <motion.a href="#contact" className="hire-btn" whileHover={{ scale:1.05 }} whileTap={{ scale:0.96 }}>
        Hire Me →
      </motion.a>
    </motion.nav>
  );
}

/* Hero — каркас как bloomestudio: огромный wordmark сверху, заголовок снизу */
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target:ref, offset:["start start","end start"] });
  const wordmarkY = useTransform(scrollYProgress, [0,1], [0,-120]);

  return (
    <section ref={ref} className="hero">
      {/* Огромный TEKO — занимает всю ширину как BLOOME */}
      <div className="hero-wordmark-wrap">
        <motion.h2
          className="hero-wordmark"
          style={{ y: wordmarkY }}
          initial={{ opacity:0, y:60 }}
          animate={{ opacity:1, y:0 }}
          transition={{ duration:1.1, ease:[0.16,1,0.3,1] }}
        >
          TEKO
        </motion.h2>
      </div>

      {/* Контент под wordmark'ом */}
      <motion.div
        className="hero-body"
        initial={{ opacity:0, y:28 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:0.8, delay:0.35 }}
      >
        <h1 className="hero-headline">
          THUMBNAILS FOR YOUTUBE<br />
          <span className="hero-accent">PIONEERING</span> AND <span className="hero-accent">VIRAL</span>
        </h1>
        <p className="hero-sub">
          Billions of clicks. Nerding out over YouTube <em>since 2020.</em><br />
          <strong>Trusted by the best, for years.</strong>
        </p>
        <div className="hero-ctas">
          <motion.a href="#work" className="btn-primary" whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }}>
            Portfolio
          </motion.a>
          <motion.a href="#about" className="btn-ghost" whileHover={{ x:5 }}>
            About me →
          </motion.a>
        </div>
      </motion.div>

      {/* Клиенты */}
      <motion.div
        className="clients-bar"
        initial={{ opacity:0, y:20 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:0.7, delay:0.6 }}
      >
        {CLIENTS.map((c,i) => (
          <motion.div
            key={i}
            className="client"
            style={{ background:c.bg, color:c.color??"#fff" }}
            initial={{ opacity:0, scale:0.5 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ delay:0.65+i*0.05 }}
            whileHover={{ scale:1.14, zIndex:10 }}
          >
            {c.label}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="work" className="portfolio-section">
      <div className="container">
        <motion.p className="section-label" {...inView}>— Portfolio</motion.p>
        <motion.h2 className="section-title-white" {...inView}>Recent work</motion.h2>
        <div className="portfolio-grid">
          {WORKS.map((w,i) => (
            <motion.div
              key={i} className="thumb" style={{ "--h": w.hue }}
              initial={{ opacity:0, scale:0.9 }}
              whileInView={{ opacity:1, scale:1 }}
              viewport={{ once:true, margin:"-60px" }}
              transition={{ duration:0.5, delay:(i%4)*0.08 }}
              whileHover={{ scale:1.04, zIndex:5 }}
            >
              {w.badge && <span className="thumb-badge" style={{ background:w.badgeColor }}>{w.badge}</span>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <motion.p className="section-label dark" {...inView}>— Testimonials</motion.p>
        <motion.h2 className="section-title-dark" {...inView}>
          What other <span className="accent-blue">creators</span> say..
        </motion.h2>
        <div className="t-grid">
          {TESTIMONIALS.map((col,ci) => (
            <div key={ci} className="t-col" style={{ marginTop: ci*40 }}>
              {col.map((t,ti) => (
                <motion.div
                  key={ti} className="t-card"
                  initial={{ opacity:0, y:28 }}
                  whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true, margin:"-60px" }}
                  transition={{ duration:0.6, delay:ci*0.1+ti*0.08 }}
                  whileHover={{ y:-4 }}
                >
                  <div className="t-head">
                    <div className="t-avatar" style={{ background:t.bg }}>{t.initials}</div>
                    <div>
                      <p className="t-name">{t.name}</p>
                      <p className="t-meta">{t.meta}</p>
                    </div>
                  </div>
                  <p className="t-quote">"{t.quote}"</p>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="resources" className="faq-section">
      <div className="container">
        <motion.p className="section-label" {...inView}>— FAQ</motion.p>
        <motion.h2 className="section-title-white" {...inView}>Frequently asked questions</motion.h2>
        <div className="faq-list">
          {FAQS.map((f,i) => (
            <motion.div
              key={i} className={`faq-item ${open===i?"open":""}`}
              initial={{ opacity:0, y:14 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay:i*0.05, duration:0.5 }}
            >
              <button className="faq-q" onClick={() => setOpen(open===i ? -1 : i)}>
                <span>{f.q}</span>
                <span className="faq-icon">{open===i ? "−" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {open===i && (
                  <motion.div
                    className="faq-a"
                    initial={{ height:0, opacity:0 }}
                    animate={{ height:"auto", opacity:1 }}
                    exit={{ height:0, opacity:0 }}
                    transition={{ duration:0.35, ease:[0.25,0.46,0.45,0.94] }}
                  >
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const CTA_AVS = [
  { l:"B",  bg:"#3B82F6", top:"12%",  left:"6%"   },
  { l:"M",  bg:"#F97316", top:"40%",  left:"13%"  },
  { l:"D",  bg:"#fde047", color:"#000", bottom:"16%", left:"8%"  },
  { l:"S",  bg:"#1a1a2e", bottom:"10%", left:"27%" },
  { l:"A",  bg:"#8B5CF6", top:"14%",  right:"7%"  },
  { l:"K",  bg:"#10B981", top:"42%",  right:"17%" },
  { l:"M",  bg:"#F59E0B", bottom:"24%",right:"8%" },
  { l:"P",  bg:"#0EA5E9", bottom:"9%", right:"25%"},
];

function CTA() {
  return (
    <section id="contact" className="cta-section">
      <div className="container">
        <div className="cta-wrap">
          {CTA_AVS.map((a,i) => (
            <motion.div
              key={i} className="cta-av"
              style={{ background:a.bg, color:a.color??"#fff", top:a.top, left:a.left, right:a.right, bottom:a.bottom }}
              animate={{ y:[0,-12,0] }}
              transition={{ repeat:Infinity, duration:4+i*0.4, ease:"easeInOut", delay:i*0.3 }}
            >
              {a.l}
            </motion.div>
          ))}
          <div className="cta-content">
            <motion.h2 className="cta-title" {...inView}>
              READY TO REFRESH<br/>
              <span className="grad-warm">YOUR PACKAGING?</span>
            </motion.h2>
            <motion.p className="cta-sub" {...inView}>
              Reach out today or message me on <strong>𝕏</strong> (@tekopsd)!
            </motion.p>
            <motion.a href="mailto:hello@teko.yt" className="btn-white" whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }}>
              Let's work together 😊
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-col">
          <h4>Navigation</h4>
          {["Home","Work","Labs","About me","Contact"].map(l=><a key={l} href="#">{l}</a>)}
        </div>
        <div className="footer-col">
          <h4>Socials</h4>
          {["Instagram","LinkedIn","TikTok","Twitter (𝕏)"].map(l=><a key={l} href="#">{l}</a>)}
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <p>TEKO Media</p><p>hello@teko.yt</p>
        </div>
        <div className="footer-col brand-col">
          <span className="footer-logo">TEKO</span>
          <p className="footer-tag">Thumbnails that pop.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 TEKO. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <div className="aurora" aria-hidden>
        <div className="blob b1"/><div className="blob b2"/>
        <div className="blob b3"/><div className="blob b4"/>
      </div>
      <main>
        <Hero />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}