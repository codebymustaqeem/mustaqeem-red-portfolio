import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import mustaqeemPhoto from '../assets/about/mustaqeem.jpg';
import { heroContent, socialLinks } from '../data/portfolioData';

const Hero = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' });
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#ff2a2a] flex items-center">

      {/* ── Subtle noise texture ── */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

      {/* ── Decorative circle accents ── */}
      <div className="absolute top-[-80px] right-[-80px] w-[320px] h-[320px] rounded-full border-[40px] border-black/8 pointer-events-none z-0" />
      <div className="absolute bottom-[-60px] left-[200px] w-[200px] h-[200px] rounded-full border-[30px] border-black/6 pointer-events-none z-0" />

      {/* ── Left social bar ── */}
      <div className="hidden lg:flex flex-col gap-6 fixed left-6 top-1/2 -translate-y-1/2 z-50">
        {[
          { href: socialLinks.github, label: "GitHub", d: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z", rule: "evenodd" },
          { href: socialLinks.linkedin, label: "LinkedIn", d: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" },
          { href: socialLinks.instagram, label: "Instagram", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
        ].map(({ href, label, d, rule }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
            className="w-9 h-9 rounded-full bg-black/15 hover:bg-white flex items-center justify-center transition-all duration-300 hover:scale-110 group">
            <svg className="w-4 h-4 text-white group-hover:text-[#ff2a2a] transition-colors" fill="currentColor" viewBox="0 0 24 24">
              {rule ? <path fillRule="evenodd" d={d} clipRule="evenodd"/> : <path d={d}/>}
            </svg>
          </a>
        ))}
        <div className="w-px h-12 bg-white/30 mx-auto" />
      </div>

      {/* ── Main layout: text left, photo right ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8 h-full pt-20">

        {/* ── LEFT: Text ── */}
        <div className="flex-1 flex flex-col justify-center max-w-lg">

          {/* Available badge */}
          <div data-aos="fade-up" data-aos-delay="0"
            className="inline-flex items-center gap-2 bg-black/15 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 w-fit">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-white/90 text-xs font-bold tracking-widest uppercase">Available for work</span>
          </div>

          {/* Name */}
          <div data-aos="fade-up" data-aos-delay="80">
            <p className="text-white/70 text-lg font-semibold mb-1">Hi, I'm</p>
            <h1 className="text-white font-black leading-[1.0] tracking-tight mb-2"
              style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}>
              Muhammad<br />
              <span className="text-black" style={{ WebkitTextStroke: "0px" }}>Mustaqeem</span>
            </h1>
          </div>

          {/* Role */}
          <div data-aos="fade-up" data-aos-delay="160"
            className="flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-white/60" />
            <span className="text-white font-bold text-xl md:text-2xl tracking-wide">Frontend Developer</span>
          </div>

          {/* Subtitle */}
          <p data-aos="fade-up" data-aos-delay="240"
            className="text-white/85 text-sm md:text-base leading-relaxed mb-8 font-medium max-w-[400px]">
            Building fast, responsive & modern web apps with React, Next.js & TypeScript.
            Also running e-commerce stores & doing digital marketing.
          </p>

          {/* CTA Buttons */}
          <div data-aos="fade-up" data-aos-delay="340"
            className="flex flex-wrap gap-3 mb-10">
            <a href={heroContent.ctaPrimary.href}
              className="px-7 py-3 rounded-full bg-white text-black font-black text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
              View My Work
            </a>
            <a href="#contact"
              className="px-7 py-3 rounded-full bg-black text-white font-black text-sm hover:bg-gray-900 transition-all duration-300 hover:scale-105">
              Contact Me
            </a>
            <a href="/Mustaqeem_Resume.pdf" download
              className="px-7 py-3 rounded-full border-2 border-white/70 text-white font-black text-sm hover:bg-white hover:text-[#ff2a2a] transition-all duration-300 hover:scale-105 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              Resume
            </a>
          </div>

          {/* Stats row */}
          <div data-aos="fade-up" data-aos-delay="440"
            className="flex gap-8 pt-6 border-t border-white/20">
            {[
              { num: "10+", label: "Projects" },
              { num: "3",   label: "Live Sites" },
              { num: "3",   label: "Stores" },
            ].map(s => (
              <div key={s.label}>
                <div className="text-white font-black text-2xl leading-none">{s.num}</div>
                <div className="text-white/60 text-xs mt-1 font-semibold uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Photo in styled frame ── */}
        <div data-aos="fade-left" data-aos-delay="200"
          className="flex-shrink-0 relative hidden md:flex items-end justify-center">

          {/* Background shape behind photo */}
          <div className="absolute bottom-0 right-0 w-[360px] h-[520px] bg-black/20 rounded-[2rem] -z-10 translate-x-3 translate-y-3" />

          {/* Main photo container */}
          <div className="relative w-[340px] h-[500px] rounded-[2rem] overflow-hidden border-4 border-white/20 shadow-[0_30px_80px_rgba(0,0,0,0.3)]">
            <img
              src={mustaqeemPhoto}
              alt="Muhammad Mustaqeem Jan"
              className="w-full h-full object-cover object-top"
            />
            {/* Bottom gradient to blend into red */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#ff2a2a]/60 via-transparent to-transparent" />
          </div>

          {/* Floating badge — top right of photo */}
          <div className="absolute top-8 -right-5 bg-white text-black rounded-xl px-4 py-2.5 shadow-xl flex items-center gap-2 font-bold text-xs whitespace-nowrap"
            style={{ animation: "floatY 3s ease-in-out infinite" }}>
            ⚛️ React Developer
          </div>

          {/* Floating badge — bottom left of photo */}
          <div className="absolute bottom-12 -left-5 bg-black text-white rounded-xl px-4 py-2.5 shadow-xl flex items-center gap-2 font-bold text-xs whitespace-nowrap"
            style={{ animation: "floatY 3s ease-in-out infinite 1.5s" }}>
            🚀 Open to Work
          </div>
        </div>
      </div>

      {/* Mobile photo strip */}
      <div className="md:hidden absolute bottom-0 right-0 w-[45%] h-[55%] z-5">
        <img src={mustaqeemPhoto} alt="Mustaqeem"
          className="w-full h-full object-cover object-top rounded-tl-[2rem]"
          style={{ maskImage: "linear-gradient(to bottom right, transparent 10%, black 40%)", WebkitMaskImage: "linear-gradient(to bottom right, transparent 10%, black 40%)" }}
        />
      </div>

      {/* Scroll arrow */}
      <div className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce pointer-events-none">
        <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
        </svg>
      </div>

      <style>{`
        @keyframes floatY {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
