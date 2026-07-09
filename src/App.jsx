import { useState, useRef, useEffect } from "react";

const content = {
  companyName: "Dentora",
  heroTitle: "Modern dental care, delivered with confidence",
  heroText:
    "Advanced technology, gentle hands, and a team that treats your comfort as seriously as your health.",
  aboutParagraphs: [
    "For over 20 years, our clinic has combined precision dentistry with a calm, welcoming environment. We believe world-class care shouldn't feel clinical — it should feel like you're in good hands.",
    "Every treatment plan starts with listening. Our doctors take the time to understand your concerns, walk you through your options in plain language, and build a plan around your comfort, budget, and goals — not a one-size-fits-all script.",
    "From routine cleanings to complex restorative work, we use the same digital-first technology found in leading clinics worldwide, paired with a team that genuinely enjoys getting to know our patients over the years.",
  ],
  contact: {
    phone: "+251 11 234 9981",
    email: "hello@dentora.com",
    bookingEmail: "eyerusabebe0@gmail.com",
    address: "Bole Road, Friendship Building, 4th Floor, Addis Ababa, Ethiopia",
  },
  services: [
    { title: "General Checkups", description: "Comprehensive exams, cleanings, and preventive care for the whole family.", icon: "🦷" },
    { title: "Cosmetic Dentistry", description: "Veneers, whitening, and smile design tailored to your features.", icon: "✨" },
    { title: "Dental Implants", description: "Permanent, natural-looking solutions backed by digital precision.", icon: "⚙️" },
    { title: "Orthodontics", description: "Clear aligners and braces for every age, planned digitally from day one.", icon: "📐" },
    { title: "Emergency Care", description: "Same-day appointments when pain can't wait.", icon: "⚡" },
    { title: "Pediatric Dentistry", description: "Gentle, friendly care designed to keep little smiles happy.", icon: "🧒" },
  ],
  process: [
    { step: "01", title: "Book online", desc: "Pick a service and a time slot that fits your schedule — takes under a minute." },
    { step: "02", title: "Meet your doctor", desc: "A full consultation and digital scan before we recommend anything." },
    { step: "03", title: "Get your plan", desc: "Clear pricing, clear timeline, no surprises — you decide when to proceed." },
    { step: "04", title: "Leave smiling", desc: "Follow-up care and check-ins included, for as long as you need them." },
  ],
};

const testimonials = [
  { name: "Sarah M.", quote: "The team made my visit feel calm and professional from start to finish.", img: "https://i.pravatar.cc/150?img=47" },
  { name: "Daniel R.", quote: "I finally found a clinic that explained everything clearly and delivered amazing results.", img: "https://i.pravatar.cc/150?img=12" },
  { name: "Ava T.", quote: "Beautiful clinic, gentle care, and a truly welcoming experience.", img: "https://i.pravatar.cc/150?img=32" },
];

/* ---------- Scroll progress bar ---------- */
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setProgress(scrolled * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-blue-400 via-blue-600 to-blue-800 transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/* ---------- Scroll reveal hook ---------- */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, className = "", delay = 0, variant = "up" }) {
  const [ref, visible] = useReveal();
  const hidden =
    variant === "up"
      ? "opacity-0 translate-y-10 blur-sm"
      : variant === "left"
      ? "opacity-0 -translate-x-10 blur-sm"
      : variant === "right"
      ? "opacity-0 translate-x-10 blur-sm"
      : "opacity-0 scale-95 blur-sm";
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0 translate-x-0 scale-100 blur-0" : hidden
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- Tilt card ---------- */
function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(10px)`,
    });
  };
  const reset = () =>
    setStyle({ transform: "perspective(900px) rotateY(0) rotateX(0) translateZ(0)" });

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ transformStyle: "preserve-3d", transition: "transform 0.15s ease-out", ...style }}
      className={className}
    >
      {children}
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-blue-900/5">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt={content.companyName} className="h-9 w-9 object-contain" />
          <span className="font-extrabold text-lg tracking-tight text-blue-950">
            {content.companyName}
          </span>
        </a>

        <ul
          className={`${
            open ? "flex" : "hidden"
          } md:flex flex-col md:flex-row absolute md:static top-full left-0 right-0 md:items-center gap-6 md:gap-9 bg-white md:bg-transparent px-6 md:px-0 py-6 md:py-0 shadow-lg md:shadow-none`}
        >
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-slate-700 hover:text-blue-600 font-medium text-sm transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="inline-block bg-gradient-to-br from-blue-500 to-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-blue-500/30 hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              Book a Call
            </a>
          </li>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5"
          aria-label="Menu"
        >
          <span className="w-6 h-0.5 bg-blue-950 rounded" />
          <span className="w-6 h-0.5 bg-blue-950 rounded" />
          <span className="w-6 h-0.5 bg-blue-950 rounded" />
        </button>
      </nav>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const wrapRef = useRef(null);
  const [glow, setGlow] = useState({ x: 50, y: 30 });

  const handleMouseMove = (e) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="home"
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      className="relative max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-20 grid md:grid-cols-2 gap-14 items-center overflow-hidden"
    >
      <div
        className="absolute w-[480px] h-[480px] bg-blue-400/20 blur-3xl rounded-full pointer-events-none transition-all duration-300 ease-out"
        style={{ left: `${glow.x}%`, top: `${glow.y}%`, transform: "translate(-50%, -50%)" }}
      />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[2px] h-40 bg-gradient-to-b from-blue-300/0 via-blue-300/40 to-blue-300/0 hidden md:block" />

      <Reveal variant="left" className="relative z-10">
        <p className="uppercase tracking-[0.18em] text-xs font-bold text-blue-500 mb-3 flex items-center gap-2">
          <span className="w-6 h-px bg-blue-500 inline-block" /> Modern Dental Care
        </p>
        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-950 leading-[1.1] tracking-tight">
          {content.heroTitle}
        </h1>
        <p className="mt-6 text-slate-500 text-lg max-w-md">{content.heroText}</p>

        {/* Mobile: side-by-side, equal width. Desktop: original auto-width flex row */}
        <div className="mt-8 grid grid-cols-2 gap-3 md:flex md:flex-wrap md:gap-4">
          <a
            href="#book"
            className="text-center bg-gradient-to-br from-blue-500 to-blue-700 text-white font-semibold px-4 md:px-7 py-3 md:py-3.5 rounded-full shadow-lg shadow-blue-500/30 hover:-translate-y-1 hover:shadow-xl transition-all text-sm md:text-base"
          >
            Book an appointment
          </a>
          <a
            href="#services"
            className="text-center bg-white text-blue-700 font-semibold px-4 md:px-7 py-3 md:py-3.5 rounded-full border border-blue-100 hover:border-blue-400 hover:-translate-y-1 transition-all text-sm md:text-base"
          >
            Explore services
          </a>
        </div>

        <div className="mt-10 flex items-center gap-4">
          <div className="flex -space-x-3">
            {[47, 12, 32, 8].map((n) => (
              <img
                key={n}
                src={`https://i.pravatar.cc/80?img=${n}`}
                alt=""
                className="w-9 h-9 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
          <p className="text-sm text-slate-500">
            <strong className="text-blue-950">4.9/5</strong> from 12,000+ patients
          </p>
        </div>
      </Reveal>

      <Reveal delay={150} variant="right" className="relative z-10">
        <TiltCard className="relative rounded-[28px] overflow-hidden shadow-2xl shadow-blue-900/20 border border-blue-100 aspect-[4/5]">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="/videos/clinic.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-blue-950/0 to-transparent" />

          <div className="absolute top-5 right-5 bg-white/95 backdrop-blur rounded-2xl px-4 py-2 shadow-lg text-center">
            <p className="text-xl font-extrabold text-blue-600 leading-none">20+</p>
            <p className="text-[10px] uppercase tracking-wide text-slate-500 mt-1">Years</p>
          </div>

          <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur rounded-2xl p-5 shadow-lg">
            <h3 className="font-bold text-blue-950 mb-2">Why patients choose us</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li className="flex gap-2"><span className="text-blue-500 font-bold">✓</span> Same-week appointments</li>
              <li className="flex gap-2"><span className="text-blue-500 font-bold">✓</span> Digital X-rays &amp; implants</li>
              <li className="flex gap-2"><span className="text-blue-500 font-bold">✓</span> Comfort-first treatment plans</li>
            </ul>
          </div>
        </TiltCard>
      </Reveal>
    </section>
  );
}

/* ---------- Trust strip ---------- */
function TrustStrip() {
  const badges = ["ADA Accredited", "ISO 9001 Certified", "20+ Years Trusted", "12k+ Patients", "Digital-First Clinic"];
  return (
    <div className="border-y border-blue-100 bg-white/60 py-5 overflow-hidden">
      <div className="flex gap-14 animate-marquee whitespace-nowrap">
        {[...badges, ...badges].map((b, i) => (
          <span key={i} className="text-xs font-semibold tracking-widest uppercase text-blue-900/40">
            {b}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee { animation: marquee 22s linear infinite; }
      `}</style>
    </div>
  );
}

/* ---------- Stats ---------- */
function Stats() {
  const stats = [
    { n: "12k+", l: "happy patients" },
    { n: "4.9/5", l: "average rating" },
    { n: "20+", l: "years of expertise" },
  ];
  return (
    <Reveal className="max-w-5xl mx-auto px-6 md:px-10 mt-8 relative z-10">
      <div className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 border border-blue-50 flex flex-wrap justify-around gap-8 px-8 py-10">
        {stats.map((s) => (
          <div key={s.l} className="text-center">
            <h3 className="text-3xl font-extrabold text-blue-600">{s.n}</h3>
            <p className="text-sm text-slate-500 mt-1">{s.l}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- Services (2 columns x 3 rows on mobile, 3x2 on desktop) ---------- */
function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 md:px-10 py-24">
      <Reveal className="text-center max-w-xl mx-auto mb-14">
        <p className="uppercase tracking-[0.18em] text-xs font-bold text-blue-500 mb-3">Services</p>
        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 tracking-tight">
          Comprehensive care for healthy, confident smiles
        </h2>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-7">
        {content.services.map((s, i) => (
          <Reveal key={s.title} delay={i * 90} variant="scale">
            <TiltCard className="group bg-white rounded-2xl md:rounded-3xl p-4 md:p-8 h-full shadow-md shadow-blue-900/5 border border-blue-50 hover:shadow-2xl hover:shadow-blue-900/10 hover:border-blue-200 transition-all">
              <div className="text-xl md:text-3xl mb-2 md:mb-4 w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                {s.icon}
              </div>
              <h3 className="font-bold text-blue-950 text-sm md:text-lg mb-1 md:mb-2">{s.title}</h3>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{s.description}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Process (2 columns on mobile, 4 on desktop) ---------- */
function Process() {
  return (
    <section className="bg-blue-50/60 py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="text-center max-w-xl mx-auto mb-14">
          <p className="uppercase tracking-[0.18em] text-xs font-bold text-blue-500 mb-3">How it works</p>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-950 tracking-tight">
            From first click to your first checkup
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 relative">
          <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-px bg-blue-200" />
          {content.process.map((p, i) => (
            <Reveal key={p.step} delay={i * 100} className="relative">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white border border-blue-100 shadow-md shadow-blue-900/5 flex items-center justify-center font-extrabold text-blue-600 relative z-10 mb-4 md:mb-5 text-sm md:text-base">
                {p.step}
              </div>
              <h3 className="font-bold text-blue-950 mb-1.5 md:mb-2 text-sm md:text-base">{p.title}</h3>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About (rebuilt for mobile so it isn't squished/stretched) ---------- */
function About() {
  return (
    <section id="about" className="relative py-14 md:py-24 my-6 md:my-10 overflow-hidden rounded-3xl md:rounded-[32px] border border-blue-100/70 bg-blue-950/90 mx-3 md:mx-10">
      <div className="absolute inset-0 z-0">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-70 md:opacity-80">
          <source src="/videos/about.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-br from-blue-950/75 via-blue-900/55 to-blue-950/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        <Reveal className="text-center max-w-2xl mx-auto mb-8 md:mb-14">
          <p className="uppercase tracking-[0.18em] text-xs font-bold text-blue-200 mb-2 md:mb-3">About us</p>
          <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight leading-snug">
            Built around comfort, precision, and trust
          </h2>
        </Reveal>

        {/* Mobile: single stacked column with generous padding, no forced stretch. Desktop: original two-column layout */}
        <div className="flex flex-col gap-6 md:grid md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:items-end">
          <Reveal variant="left" className="rounded-2xl md:rounded-[28px] border border-white/15 bg-white/15 backdrop-blur-md p-5 md:p-8 shadow-2xl shadow-black/20">
            <div className="space-y-3 md:space-y-4">
              {content.aboutParagraphs.map((p, i) => (
                <p key={i} className="text-[13px] md:text-base text-blue-50/95 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} variant="right">
            <TiltCard className="rounded-2xl md:rounded-[28px] bg-white/95 backdrop-blur p-5 md:p-9 shadow-2xl shadow-black/25 border border-white/20">
              <h3 className="font-bold text-blue-950 text-lg md:text-xl mb-2 md:mb-3">Our promise</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                We offer transparent care plans, modern technology, and thoughtful support
                from your first call to your final follow-up. No surprise fees, no rushed
                appointments — just a team that treats every visit like it matters.
              </p>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials (Instagram-style card on mobile, grid on desktop) ---------- */
function Testimonials() {
  return (
    <section id="testimonials" className="max-w-7xl mx-auto px-4 md:px-10 py-16 md:py-24">
      <Reveal className="text-center max-w-xl mx-auto mb-10 md:mb-14">
        <p className="uppercase tracking-[0.18em] text-xs font-bold text-blue-500 mb-3">Testimonials</p>
        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 tracking-tight">
          What our patients say
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-7">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 90} variant="scale">
            <TiltCard className="bg-white rounded-3xl overflow-hidden shadow-md shadow-blue-900/5 border border-blue-50 hover:shadow-2xl hover:shadow-blue-900/10 transition-shadow">
              {/* Instagram-post style header: avatar + name pinned at top */}
              <div className="flex items-center gap-3 px-5 pt-5 pb-3 border-b border-blue-50">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-blue-100"
                />
                <div>
                  <strong className="text-blue-900 text-sm block">{t.name}</strong>
                  <span className="text-[11px] text-blue-400 font-medium">Verified patient</span>
                </div>
                <div className="ml-auto flex gap-0.5 text-amber-400 text-xs">
                  {"★★★★★"}
                </div>
              </div>
              <div className="px-5 pb-6 pt-3">
                <p className="text-slate-600 text-sm md:text-base italic leading-relaxed">"{t.quote}"</p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Book a Call — sends directly via mailto, no backend ---------- */
function Book() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: content.services[0].title,
    day: "",
    date: "",
    time: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const timeSlots = ["9:00 AM", "11:30 AM", "1:00 PM", "3:30 PM", "5:00 PM"];
  const dayOptions = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.day || !form.date || !form.time) {
      setError("Please complete your name, phone number, preferred day, date, and time before sending your request.");
      return;
    }

    setError("");
    const subject = encodeURIComponent(`New appointment request — ${form.name || "New patient"}`);
    const body = encodeURIComponent(
      `New booking request from the Dentora website:\n\n` +
        `Name: ${form.name}\n` +
        `Phone: ${form.phone || "Not provided"}\n` +
        `Service: ${form.service}\n` +
        `Preferred day: ${form.day || "Not specified"}\n` +
        `Preferred date: ${form.date || "Not specified"}\n` +
        `Preferred time: ${form.time || "Not specified"}\n`
    );

    window.location.href = `mailto:${content.contact.bookingEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="book" className="max-w-7xl mx-auto px-6 md:px-10 py-24">
      <Reveal className="text-center max-w-xl mx-auto mb-14">
        <p className="uppercase tracking-[0.18em] text-xs font-bold text-blue-500 mb-3">Book a Call</p>
        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 tracking-tight">
          Reserve your appointment in under a minute
        </h2>
        <p className="text-slate-500 mt-3">
          Fill in your details — this opens your email app with everything pre-filled, sent straight to our booking team.
        </p>
      </Reveal>

      <Reveal variant="scale" className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl shadow-blue-900/10 border border-blue-100">
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-14 h-14 mx-auto rounded-full bg-blue-50 flex items-center justify-center text-2xl text-blue-600 mb-4">✓</div>
              <h3 className="font-bold text-blue-950 text-xl mb-2">Almost done</h3>
              <p className="text-slate-500">
                Your email app should have opened with your request ready to send to our booking team. If it didn't open,
                email us directly at{" "}
                <a href={`mailto:${content.contact.bookingEmail}`} className="text-blue-600 font-medium hover:underline">
                  {content.contact.bookingEmail}
                </a>.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm text-blue-600 font-semibold hover:underline"
              >
                Edit and resend
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-blue-950 mb-1.5">Your name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Abebe Kebede"
                  className="w-full rounded-xl border border-blue-100 px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-blue-950 mb-1.5">Phone number</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+251 9xx xxx xxx"
                  className="w-full rounded-xl border border-blue-100 px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-blue-950 mb-1.5">Service</label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full rounded-xl border border-blue-100 px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                >
                  {content.services.map((s) => (
                    <option key={s.title} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-blue-950 mb-1.5">Preferred day</label>
                  <select
                    required
                    value={form.day}
                    onChange={(e) => setForm({ ...form, day: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                  >
                    <option value="">Choose a day</option>
                    {dayOptions.map((day) => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-blue-950 mb-1.5">Preferred date</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {error ? (
                <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">{error}</p>
              ) : null}

              <div>
                <label className="block text-sm font-semibold text-blue-950 mb-1.5">Preferred time</label>
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setForm({ ...form, time: t })}
                      className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                        form.time === t
                          ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/30"
                          : "bg-white text-slate-600 border-blue-100 hover:border-blue-400"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-br from-blue-500 to-blue-700 text-white font-semibold py-3.5 rounded-full shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 hover:shadow-xl transition-all"
              >
                Send booking request
              </button>
              <p className="text-xs text-slate-400 text-center">
                Need to reach us directly instead? See our{" "}
                <a href="#contact" className="text-blue-600 font-medium hover:underline">contact details</a>.
              </p>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Contact — polished, Instagram-clean cards ---------- */
function Contact() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 md:px-10 py-16 md:py-24">
      <Reveal className="text-center max-w-xl mx-auto mb-10 md:mb-14">
        <p className="uppercase tracking-[0.18em] text-xs font-bold text-blue-500 mb-3">Contact</p>
        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 tracking-tight">
          Visit us or reach out directly
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-7 max-w-4xl mx-auto">
        <Reveal variant="left">
          <TiltCard className="bg-white rounded-3xl p-6 md:p-8 h-full shadow-md shadow-blue-900/5 border border-blue-50 flex items-start gap-4">
            <div className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center text-xl">📍</div>
            <div>
              <h3 className="font-bold text-blue-950 mb-1">Our clinic</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{content.contact.address}</p>
            </div>
          </TiltCard>
        </Reveal>
        <Reveal variant="right">
          <TiltCard className="bg-white rounded-3xl p-6 md:p-8 h-full shadow-md shadow-blue-900/5 border border-blue-50 flex items-start gap-4">
            <div className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center text-xl">📞</div>
            <div>
              <h3 className="font-bold text-blue-950 mb-1">Call or email</h3>
              <p className="text-slate-500 text-sm mb-0.5">{content.contact.phone}</p>
              <p className="text-slate-500 text-sm">{content.contact.email}</p>
              <a
                href={`tel:${content.contact.phone}`}
                className="inline-block mt-3 text-blue-600 font-semibold text-sm hover:underline"
              >
                Call now →
              </a>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Footer — cleaner mobile stacking, polished spacing ---------- */
function Footer() {
  return (
    <footer className="bg-blue-950 pt-12 md:pt-16 pb-8 px-5 md:px-6 rounded-t-[28px] md:rounded-none">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-12">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <img src="/logo.png" alt={content.companyName} className="h-7 w-7 object-contain" />
            <span className="font-extrabold text-white">{content.companyName}</span>
          </div>
          <p className="text-white/50 text-sm leading-relaxed max-w-[220px]">
            Modern dental care in the heart of Addis Ababa.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-white/50">
            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Get in touch</h4>
          <ul className="space-y-2 text-sm text-white/50">
            <li><a href="#book" className="hover:text-white transition-colors">Book a call</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact info</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between gap-2">
        <p className="text-white/40 text-xs">© 2026 {content.companyName}. All rights reserved.</p>
        <p className="text-white/40 text-xs">Addis Ababa, Ethiopia</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="bg-gradient-to-b from-white to-blue-50 min-h-screen overflow-x-hidden pt-20 scroll-smooth">
      <ScrollProgress />
      <Nav />
      <Hero />
      <TrustStrip />
      <Stats />
      <Services />
      <Process />
      <About />
      <Testimonials />
      <Book />
      <Contact />
      <Footer />
    </div>
  );
}