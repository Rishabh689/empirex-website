"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Camera, Check, Menu, Play, Plus, Sparkles as SparkleIcon, Target, UsersRound, UserRound, X, Zap } from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Group, Mesh } from "three";

const serviceItems = [
  { number: "01", title: "Performance marketing", text: "Meta aur Google campaigns jo qualified enquiries ko real business growth mein badlein.", icon: Target, tags: ["Meta Ads", "Google Ads", "Lead Generation"] },
  { number: "02", title: "Social media", text: "Strategy, content aur community—taaki brand sirf dikhe nahi, yaad bhi rahe.", icon: SparkleIcon, tags: ["Content", "Management", "Engagement"] },
  { number: "03", title: "Creative production", text: "Thumb-stopping video aur creative assets, built to earn attention and action.", icon: Play, tags: ["Video", "Reels", "Creative"] },
  { number: "04", title: "PR & brand growth", text: "Stronger brand perception aur har touchpoint par aapki story ka impact.", icon: Zap, tags: ["PR", "Positioning", "Growth"] },
];

const workItems = [
  { client: "Ritu IVF · Jaipur", sector: "HEALTHCARE", title: "More hopeful conversations. Every month.", result: "3,000+", resultLabel: "monthly leads", style: "work-card--one", mark: "R" },
  { client: "Takshila Group", sector: "EDUCATION", title: "Turning curiosity into campus visits.", result: "10–20×", resultLabel: "reported ROAS", style: "work-card--two", mark: "T" },
  { client: "Elios Health", sector: "HEALTHCARE", title: "A clearer path from search to care.", result: "100×", resultLabel: "reported ROAS", style: "work-card--three", mark: "E" },
];

const upcomingTeam = [
  { number: "03", role: "Developer" },
  { number: "04", role: "Team member" },
  { number: "05", role: "Team member" },
  { number: "06", role: "Team member" },
  { number: "07", role: "Team member" },
];

const packages = [
  {
    name: "Social Starter",
    level: "01 / ESSENTIAL",
    price: "₹25,000",
    intro: "A consistent social presence with a focused growth plan.",
    features: [
      "Instagram & Facebook management",
      "10–12 Reels every month",
      "Google Business Profile setup and initial local SEO",
      "Business video scripting and shoots as needed each month",
      "1 Meta lead generation campaign each month",
      "24/7 call support",
      "Guaranteed growth within 3 months, with a strong reach jump in month 1",
    ],
    corrections: "Client-requested changes: up to 2 free correction rounds.",
    agencyFixes: "Our errors: fixed as many times as needed, at no extra cost.",
    payment: "10% advance to start; remaining balance due at month-end.",
  },
  {
    name: "Growth Partner",
    level: "02 / MOST POPULAR",
    price: "₹49,999",
    intro: "More content, better production and a custom website.",
    features: [
      "Instagram, Facebook, YouTube & LinkedIn management",
      "15–18 Reels every month with trend-led edits and motion graphics",
      "5 edited YouTube videos with thumbnails and researched topics",
      "Complete Google Business Profile SEO",
      "Meta Ads strategy and lead campaign management",
      "Unlimited performance-focused creative designs",
      "Weekly performance report and 24/7 call support",
      "Business video scripting and shoots as needed each month",
      "1 fully custom website with initial SEO",
      "Guaranteed growth within 3 months, with a strong reach jump in month 1",
    ],
    corrections: "Client-requested changes: up to 2 free correction rounds.",
    agencyFixes: "Our errors: fixed as many times as needed, at no extra cost.",
    payment: "10% advance to start; remaining balance due at month-end.",
  },
  {
    name: "Full-Scale Growth",
    level: "03 / COMPLETE",
    price: "₹99,999",
    intro: "Full-funnel marketing, premium content and a custom 3D website.",
    features: [
      "Instagram, Facebook, YouTube, LinkedIn & Reddit management",
      "25–30 Reels and unlimited Stories every month",
      "Trend-led video editing with 2D/3D motion graphics and researched scripts",
      "15 edited YouTube videos with thumbnails and researched topics",
      "Google Business Profile setup, audit and complete local SEO",
      "Meta and Google Ads strategy and campaign management",
      "Sales support, unlimited creatives and campaign setups",
      "Weekly performance report and 24/7 call support",
      "Business video scripting and shoots as needed each month",
      "Personal shoots for family or religious events, outings and nearby trips; content for your own social media or WhatsApp",
      "Custom 3D website with light post-launch tweaks and website SEO",
      "Guaranteed growth within 3 months, with a strong reach jump in month 1",
    ],
    bonus: "Bonus: 3 short-clip pages across Instagram & YouTube, with daily uploads to build brand recall.",
    corrections: "Client-requested changes: unlimited correction rounds, including post-publication support.",
    agencyFixes: "Our errors: fixed as many times as needed, at no extra cost.",
    payment: "10% advance to start; remaining balance due at month-end.",
  },
];

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } } as const;

function Core() {
  const group = useRef<Group>(null);
  const shell = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (!group.current || !shell.current) return;
    group.current.rotation.y += delta * 0.1;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.28) * 0.11 + state.pointer.y * 0.12;
    group.current.rotation.z = -state.pointer.x * 0.08;
    shell.current.rotation.y -= delta * 0.16;
    shell.current.rotation.x += delta * 0.1;
  });
  return (
    <group ref={group}>
      <Float speed={1.3} rotationIntensity={0.14} floatIntensity={0.33}>
        <mesh>
          <icosahedronGeometry args={[1.1, 5]} />
          <MeshDistortMaterial color="#e52532" roughness={0.18} metalness={0.68} distort={0.27} speed={1.6} emissive="#5b0711" emissiveIntensity={0.72} />
        </mesh>
        <mesh ref={shell} scale={1.48}>
          <icosahedronGeometry args={[1, 1]} />
          <meshPhysicalMaterial color="#ffb1a1" roughness={0.15} metalness={0.88} wireframe transparent opacity={0.28} />
        </mesh>
        <mesh rotation={[0.72, 0.2, 0.4]}>
          <torusGeometry args={[1.63, 0.012, 8, 180]} />
          <meshBasicMaterial color="#ff4b56" />
        </mesh>
        <mesh rotation={[1.1, 0.6, -0.36]}>
          <torusGeometry args={[1.86, 0.007, 8, 180]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.52} />
        </mesh>
      </Float>
      <Sparkles count={96} scale={5.8} size={2.1} speed={0.28} color="#ff747b" opacity={0.86} />
      <pointLight color="#ed202e" intensity={19} distance={8} position={[1.6, 0.2, 2]} />
      <pointLight color="#ffb7a2" intensity={8} distance={7} position={[-2, 1.8, -1]} />
    </group>
  );
}

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6.2], fov: 38 }} dpr={[1, 1.4]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.4} />
      <Suspense fallback={null}><Core /></Suspense>
    </Canvas>
  );
}

function Brand() {
  return <a className="brand" href="#home" aria-label="EmpireX Performance Marketing home"><Image src="/empirex-logo.webp" alt="EmpireX Performance Marketing" width={1000} height={334} className="brand-image" /></a>;
}

function MagneticLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={`magnetic-link ${className}`}><span>{children}</span><ArrowUpRight size={17} strokeWidth={1.7} /></a>;
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  useEffect(() => setMounted(true), []);
  const motionProps = !mounted
    ? { initial: false as const, variants: reveal }
    : reduceMotion
      ? { initial: false as const, animate: "visible" as const, variants: reveal }
      : { initial: "hidden" as const, whileInView: "visible" as const, viewport: { once: true, amount: 0.18 }, variants: reveal };
  return (
    <main id="home">
      <header className="site-header">
        <div className="header-inner"><Brand />
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a><a href="#about" onClick={() => setMenuOpen(false)}>About us</a><a href="#contact" className="nav-mobile-cta" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
          </nav>
          <a href="#contact" className="header-cta">Let’s talk <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow--left" /><div className="hero-glow hero-glow--right" />
        <div className="hero-copy">
          <motion.div {...motionProps} className="eyebrow"><span className="status-dot" /> PERFORMANCE MARKETING · BUILT FOR GROWTH</motion.div>
          <motion.h1 {...motionProps} id="hero-title">Growth that<br />moves <span>you forward.</span></motion.h1>
          <motion.p {...motionProps} className="hero-description">We help ambitious healthcare, education and automobile brands turn attention into measurable growth.</motion.p>
          <motion.div {...motionProps} className="hero-actions"><MagneticLink href="#contact" className="button-primary">Build your growth plan</MagneticLink><a className="text-link" href="#work"><span className="play-icon"><Play size={12} fill="currentColor" /></span> See our work</a></motion.div>
          <motion.div {...motionProps} className="hero-proof"><div className="avatar-stack"><span>H</span><span>R</span><span>+</span></div><div><strong>Built on real partnerships</strong><small>Growth-minded people, working together</small></div></motion.div>
        </div>
        <motion.div className="hero-orb" initial={false} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}><div className="orb-label orb-label--top"><span>01 / STRATEGY</span><i /></div><div className="orb-label orb-label--bottom"><i /><span>GROWTH ENGINE · LIVE</span></div><div className="orb-crosshair orb-crosshair--one" /><div className="orb-crosshair orb-crosshair--two" /><HeroScene /><div className="orb-center-label">E<span>X</span></div></motion.div>
        <div className="hero-aside"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></div>
        <div className="hero-bottomline"><span>INDEPENDENT GROWTH AGENCY · RAJASTHAN, INDIA</span><span>26°54&apos; N&nbsp;&nbsp; 75°47&apos; E</span></div>
      </section>

      <section className="trust-strip"><div className="trust-label">GROWTH PARTNERS TO BRANDS IN</div><div className="trust-industries"><span>HEALTHCARE</span><b>✳</b><span>EDUCATION</span><b>✳</b><span>AUTOMOBILE</span><b>✳</b><span>AND BEYOND</span></div></section>

      <section className="section services-section" id="services">
        <motion.div {...motionProps} className="section-heading"><div><span className="section-kicker">01 — WHAT WE DO</span><h2>Make every move<br /> <span>mean more.</span></h2></div><p>Good marketing gets attention.<br />Great marketing creates momentum.<br />We build the second kind.</p></motion.div>
        <div className="service-grid">{serviceItems.map((service, index) => { const Icon = service.icon; return <motion.article {...motionProps} transition={{ ...reveal.visible.transition, delay: index * 0.07 }} className="service-card" key={service.number}><div className="service-card-top"><span>{service.number} / 04</span><Icon size={21} strokeWidth={1.4} /></div><h3>{service.title}</h3><p>{service.text}</p><div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="card-arrow" href="#contact" aria-label={`Ask us about ${service.title}`}><ArrowUpRight size={19} /></a></motion.article>; })}</div>
      </section>

      <section className="section pricing-section" id="packages">
        <motion.div {...motionProps} className="section-heading pricing-heading"><div><span className="section-kicker">02 — MONTHLY GROWTH PLANS</span><h2>Choose your next<br /><span>growth move.</span></h2></div><p>Clear monthly plans, built around the level of content and growth support your business needs.</p></motion.div>
        <div className="pricing-grid">{packages.map((plan, index) => <motion.article {...motionProps} transition={{ ...reveal.visible.transition, delay: index * 0.08 }} className={`plan-card ${index === 1 ? "plan-card--featured" : ""}`} key={plan.name}>
          <div className="plan-topline"><span>{plan.level}</span>{index === 1 && <span className="plan-badge">MOST POPULAR</span>}</div>
          <h3>{plan.name}</h3><p className="plan-intro">{plan.intro}</p>
          <div className="plan-price"><strong>{plan.price}</strong><span>/ month</span></div>
          <ul className="plan-features">{plan.features.map((feature) => <li key={feature}><Check size={15} /><span>{feature}</span></li>)}</ul>
          {plan.bonus && <div className="plan-bonus"><SparkleIcon size={16} /><span><strong>{plan.bonus.split(":")[0]}:</strong>{plan.bonus.split(":").slice(1).join(":")}</span></div>}
          <div className="plan-policy"><span className="plan-policy-title">REVISION POLICY</span><p><strong>EmpireX errors:</strong> {plan.agencyFixes.replace("Our errors: ", "")}</p><p><strong>Client-requested changes:</strong> {plan.corrections.replace("Client-requested changes: ", "")}</p></div>
          <div className="plan-payment"><span>PAYMENT</span><p>{plan.payment}</p></div>
          <a href="#contact" className="plan-cta">Discuss this plan <ArrowUpRight size={16} /></a>
        </motion.article>)}</div>
        <p className="pricing-footnote">All prices are monthly. Timely approvals and account access help us stay on schedule.</p>
      </section>

      <section className="manifesto-section"><div className="manifesto-inner"><motion.div {...motionProps} className="manifesto-number">[ 03 — OUR APPROACH ]</motion.div><motion.p {...motionProps}>We don’t chase <span>vanity.</span><br />We create <em>real momentum.</em></motion.p><motion.div {...motionProps} className="manifesto-foot"><span>Strategy first. Creativity always. Growth, measured.</span><ArrowDownRight size={21} /></motion.div><div className="manifesto-rings"><span /><span /><span /></div></div></section>

      <section className="section work-section" id="work">
        <motion.div {...motionProps} className="section-heading work-heading"><div><span className="section-kicker">04 — SELECTED WORK</span><h2>Proof over<br /><span>promises.</span></h2></div><p>Different challenges.<br />One shared ambition: <strong>growth that lasts.</strong></p></motion.div>
        <div className="work-grid">{workItems.map((work, index) => <motion.article {...motionProps} transition={{ ...reveal.visible.transition, delay: index * 0.1 }} key={work.client} className={`work-card ${work.style}`}><div className="work-art"><span className="work-sector">{work.sector} <ArrowUpRight size={13} /></span><div className="work-graphic"><div className="work-orbit work-orbit--one" /><div className="work-orbit work-orbit--two" /><span>{work.mark}</span><div className="work-data">{[0, 1, 2, 3, 4].map((bar) => <i key={bar} />)}</div></div><span className="work-result"><strong>{work.result}</strong><small>{work.resultLabel}</small></span></div><div className="work-info"><span>{work.client}</span><h3>{work.title}</h3><a href="#contact" aria-label={`Discuss ${work.client} results`}><ArrowUpRight size={18} /></a></div></motion.article>)}</div>
        <motion.div {...motionProps} className="work-note"><span>*Results are based on specific client campaigns and may vary by market, offer and budget.</span><a href="#contact">Have a growth challenge? <ArrowRight size={14} /></a></motion.div>
      </section>

      <section className="numbers-section"><div className="numbers-inner"><motion.div {...motionProps} className="numbers-intro"><span className="section-kicker">THE IMPACT SO FAR</span><p>Not just clicks.<br /><span>Change.</span></p></motion.div><motion.div {...motionProps} className="number-item"><strong>₹5Cr<span>+</span></strong><small>Revenue generated<br />for our partners</small></motion.div><motion.div {...motionProps} className="number-item"><strong>100<span>%</span></strong><small>Client satisfaction<br />across our partnerships</small></motion.div><motion.div {...motionProps} className="number-item"><strong>3</strong><small>Industries served<br />with focused expertise</small></motion.div><span className="numbers-disclaimer">Portfolio-reported outcomes. Individual results vary.</span></div></section>

      <section className="section about-section" id="about">
        <motion.div {...motionProps} className="about-header"><span className="section-kicker">05 — THE PEOPLE BEHIND THE MOMENTUM</span><h2>The people behind<br /><span>your next breakthrough.</span></h2><p>Strategy, creativity and execution—under one roof, moving in one direction.</p></motion.div>
        <div className="team-grid">
          <motion.article {...motionProps} className="team-card"><div className="team-portrait team-portrait--himanshu"><Image src="/team/himanshu-yadav.webp" alt="Himanshu Yadav, founder of EmpireX" fill sizes="(max-width: 680px) 240px, 240px" className="team-photo" /><div className="portrait-orbit" /><small>FOUNDER</small></div><div className="team-meta"><div><h3>Himanshu Yadav</h3><span>Founder</span></div><a href="#contact" aria-label="Contact Himanshu"><ArrowUpRight size={17} /></a></div><p>Started EmpireX with one belief: growth should be measurable, meaningful and built together.</p></motion.article>
          <motion.article {...motionProps} className="team-card"><div className="team-portrait team-portrait--rishabh"><Image src="/team/rishabh-jeet-singh-yadav.webp" alt="Rishabh Jeet Singh Yadav, Head of Operations at EmpireX" fill sizes="(max-width: 680px) 240px, 240px" className="team-photo" /><div className="portrait-orbit" /><small>OPERATIONS</small></div><div className="team-meta"><div><h3>Rishabh Jeet Singh Yadav</h3><span>Head of Operations</span></div><a href="#contact" aria-label="Contact Rishabh"><ArrowUpRight size={17} /></a></div><p>Bringing focus to the moving parts—so good ideas become thoughtful, consistent delivery.</p></motion.article>
          {upcomingTeam.map((member) => <motion.article {...motionProps} className="team-card team-card--placeholder" key={member.number}><div className="team-portrait team-portrait--placeholder"><div className="placeholder-orbit" /><UserRound size={53} strokeWidth={1.1} /><span className="team-slot-number">{member.number} / 07</span></div><div className="team-meta"><div><h3>{member.role}</h3><span>Details coming soon</span></div></div><p>We’ll add their name, role, photo and story here.</p></motion.article>)}
        </div>
      </section>

      <section className="faq-section"><div className="faq-inner"><motion.div {...motionProps} className="faq-intro"><span className="section-kicker">A FEW GOOD QUESTIONS</span><h2>Before we<br /><span>get started.</span></h2><p>Curious about how we work? Let’s clear a few things up.</p></motion.div><div className="faq-list">{[
        ["Who do you work with?", "We focus on lead generation for healthcare, education and automobile businesses. If your goal is qualified enquiries and measurable growth, let’s talk."],
        ["Do you work with brands outside Rajasthan?", "Yes. EmpireX is based in Rajasthan and works with clients across India."],
        ["What happens after I reach out?", "We’ll learn about your business, goals and current challenges, then suggest a practical next step—no pressure."],
        ["How soon can we start?", "Once we understand the scope and align on a plan, we’ll agree on a clear onboarding timeline together."],
      ].map(([question, answer], index) => <div className={`faq-item ${activeFaq === index ? "faq-item--active" : ""}`} key={question}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>{question}</span><Plus size={17} /></button><div className="faq-answer"><p>{answer}</p></div></div>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="contact-glow" /><motion.div {...motionProps} className="contact-inner"><span className="section-kicker"><span className="status-dot" /> 06 — YOUR NEXT MOVE</span><h2>Ready to make<br /> <span>growth happen?</span></h2><p>Tell us where you want to go. We’ll figure out the next move together.</p><a href="https://www.instagram.com/empirex_marketing/" target="_blank" rel="noreferrer" className="button-primary contact-button">Start a conversation <ArrowUpRight size={18} /></a><small>Reach out to EmpireX on Instagram.</small></motion.div><div className="contact-side-note">EMPIREX · GROWTH PARTNER</div></section>

      <footer className="site-footer"><div className="footer-top"><Brand /><p>Growth, in motion.<br />Based in Rajasthan. Built for what’s next.</p><div className="footer-socials"><a href="https://www.instagram.com/empirex_marketing/" aria-label="EmpireX on Instagram" target="_blank" rel="noreferrer"><Camera size={17} /></a><a href="#contact" aria-label="Connect with EmpireX"><UsersRound size={17} /></a></div></div><div className="footer-bottom"><span>© 2026 EMPIREX. ALL RIGHTS RESERVED.</span><div><a href="#services">SERVICES</a><a href="#work">WORK</a><a href="#contact">CONTACT</a></div><a href="#home">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}
