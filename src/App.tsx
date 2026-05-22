import { useState, useEffect, useRef } from 'react';
import {
  Anchor,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Star,
  CheckCircle,
  Users,
  TrendingUp,
  Award,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';

function useIntersection(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Join Now', href: '#forms' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Stats', href: '#stats' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-navy-950 shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-gold-500 rounded-full flex items-center justify-center group-hover:bg-gold-400 transition-colors">
            <Anchor size={18} className="text-navy-950" strokeWidth={2.5} />
          </div>
          <span className="font-serif font-700 text-white text-lg tracking-wide leading-tight">
            Anchor <span className="text-gold-400">Property</span> Group
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-white/80 hover:text-gold-400 transition-colors tracking-wide"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#forms"
          className="hidden md:inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-gold-500/30"
        >
          Join Free <ArrowRight size={14} />
        </a>

        <button
          className="md:hidden text-white p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-navy-950 border-t border-white/10 px-6 py-4">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-white/80 hover:text-gold-400 font-medium transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#forms"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-5 py-2.5 rounded-full transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Join Free <ArrowRight size={14} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-950"
    >
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg)',
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900/90 to-navy-950" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-950 to-transparent" />

      {/* Decorative gold accent lines */}
      <div className="absolute top-1/4 left-0 w-64 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      <div className="absolute bottom-1/3 right-0 w-64 h-px bg-gradient-to-l from-transparent via-gold-500/40 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
          <span className="text-gold-400 text-sm font-medium tracking-wider uppercase">
            #1 Wholesale Dispo Network
          </span>
        </div>

        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-700 text-white mb-6 leading-tight">
          Connect.{' '}
          <span className="text-gold-400">Match.</span>{' '}
          Close Deals.
        </h1>

        <p className="text-navy-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          The #1 Wholesale Real Estate Dispo Network connecting wholesalers with verified cash buyers
          nationwide.{' '}
          <span className="text-gold-400 font-medium">Free to join</span> — we only get paid when
          you get paid.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#forms"
            className="group inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-base px-8 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-gold-500/30 hover:-translate-y-0.5"
          >
            Join as Wholesaler
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#forms"
            className="group inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 hover:border-gold-400/50 text-white font-bold text-base px-8 py-4 rounded-full transition-all duration-200 hover:-translate-y-0.5 backdrop-blur-sm"
          >
            Join as Cash Buyer
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: '1,000+', label: 'Cash Buyers' },
            { value: '20+', label: 'States Active' },
            { value: '15%', label: 'Fee at Close' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-gold-400 font-serif text-2xl font-bold">{s.value}</div>
              <div className="text-navy-300 text-xs mt-0.5 tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#how-it-works"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-gold-400 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}

function HowItWorks() {
  const { ref, visible } = useIntersection();

  const steps = [
    {
      number: '01',
      icon: <TrendingUp size={28} />,
      title: 'Submit Your Deal',
      description:
        'Fill out our simple form with your wholesale deal details. Property address, ARV, asking price, and any relevant photos or inspection reports.',
    },
    {
      number: '02',
      icon: <Users size={28} />,
      title: 'Get Matched With Buyers',
      description:
        "Our team immediately pushes your deal to our network of 1,000+ verified cash buyers in your market. We match you with serious investors ready to move fast.",
    },
    {
      number: '03',
      icon: <Award size={28} />,
      title: 'Close and Get Paid',
      description:
        'We facilitate the connection and help get the deal to closing. Our 15% fee is only collected upon a successful close — zero risk on your end.',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest">
            Simple Process
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-950 mt-3 mb-4">
            How It Works
          </h2>
          <p className="text-navy-500 text-lg max-w-xl mx-auto">
            Three simple steps to close more deals and grow your wholesale business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300" />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`relative transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="bg-navy-50 rounded-2xl p-8 hover:shadow-xl hover:shadow-navy-200/50 transition-all duration-300 hover:-translate-y-1 group border border-navy-100">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-navy-950 rounded-xl flex items-center justify-center text-gold-400 shrink-0 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors duration-300">
                    {step.icon}
                  </div>
                  <span className="font-serif text-4xl font-bold text-navy-100 group-hover:text-gold-100 transition-colors leading-none mt-2">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">{step.title}</h3>
                <p className="text-navy-500 leading-relaxed text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Forms() {
  const { ref, visible } = useIntersection();

  return (
    <section id="forms" className="py-24 bg-navy-950">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="text-gold-400 font-semibold text-sm uppercase tracking-widest">
            Get Started Today
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Join the Network
          </h2>
          <p className="text-navy-300 text-lg max-w-xl mx-auto">
            Free to join. Select your role below and fill out the quick form to get connected.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Wholesaler Form */}
          <div
            className={`transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="bg-navy-900 border border-navy-700 rounded-2xl overflow-hidden hover:border-gold-500/40 transition-colors duration-300">
              <div className="bg-navy-800 px-8 py-5 flex items-center gap-3 border-b border-navy-700">
                <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center">
                  <TrendingUp size={20} className="text-navy-950" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">Join as a Wholesaler</h3>
                  <p className="text-navy-400 text-xs mt-0.5">Submit deals, get buyers fast</p>
                </div>
              </div>
              <div className="p-2">
                <iframe
                  className="airtable-embed w-full"
                  src="https://airtable.com/embed/appx3w2VcLb8JVz24/pagMCKLdqrVcpVOvr/form"
                  frameBorder="0"
                  width="100%"
                  height="600"
                  style={{ background: 'transparent', border: 'none' }}
                  title="Join as a Wholesaler"
                />
              </div>
            </div>
          </div>

          {/* Cash Buyer Form */}
          <div
            className={`transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="bg-navy-900 border border-navy-700 rounded-2xl overflow-hidden hover:border-gold-500/40 transition-colors duration-300">
              <div className="bg-navy-800 px-8 py-5 flex items-center gap-3 border-b border-navy-700">
                <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center">
                  <Users size={20} className="text-navy-950" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">Join as a Cash Buyer</h3>
                  <p className="text-navy-400 text-xs mt-0.5">Access off-market deals nationwide</p>
                </div>
              </div>
              <div className="p-2">
                <iframe
                  className="airtable-embed w-full"
                  src="https://airtable.com/embed/appx3w2VcLb8JVz24/pagM8tu18FBeSxmVB/form"
                  frameBorder="0"
                  width="100%"
                  height="600"
                  style={{ background: 'transparent', border: 'none' }}
                  title="Join as a Cash Buyer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { ref, visible } = useIntersection();

  const testimonials = [
    {
      name: 'Marcus T.',
      role: 'Wholesaler — Dallas, TX',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=200&h=200&fit=crop',
      quote:
        "Anchor Property Group helped me close a deal I had been sitting on for over a month. Within 48 hours of submitting, they connected me with a cash buyer who closed in two weeks. The process was seamless and their network is the real deal.",
      deal: 'Closed $42,000 assignment fee',
    },
    {
      name: 'Jasmine R.',
      role: 'Wholesaler — Atlanta, GA',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=200&h=200&fit=crop',
      quote:
        "I was skeptical at first because I'd tried other dispo services with no results. Anchor was different — they actually vetted their buyers. My last two deals both closed through their network. The fee-only-at-close model builds real trust.",
      deal: 'Closed 2 deals in 90 days',
    },
    {
      name: 'Derek M.',
      role: 'Wholesaler — Phoenix, AZ',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=200&h=200&fit=crop',
      quote:
        "Carson and the team at Anchor are professional, responsive, and connected. They pushed my distressed SFR to buyers across the Southwest and had three offers within a week. I've recommended them to every wholesaler in my mastermind group.",
      deal: 'Sold off-market SFR in 9 days',
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-navy-50">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest">
            Success Stories
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-950 mt-3 mb-4">
            What Wholesalers Are Saying
          </h2>
          <p className="text-navy-500 text-lg max-w-xl mx-auto">
            Real results from real wholesalers who closed deals through our network.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:shadow-navy-200/40 transition-all duration-300 hover:-translate-y-1 border border-navy-100 flex flex-col h-full">
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} size={15} className="fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-navy-600 leading-relaxed text-sm flex-1 italic mb-6">
                  "{t.quote}"
                </p>
                <div className="border-t border-navy-100 pt-5 flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-gold-200"
                  />
                  <div>
                    <div className="font-semibold text-navy-900 text-sm">{t.name}</div>
                    <div className="text-navy-400 text-xs">{t.role}</div>
                    <div className="text-gold-600 text-xs font-medium mt-0.5">{t.deal}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const { ref, visible } = useIntersection();

  const stats = [
    {
      icon: <MapPin size={28} />,
      value: 'Nationwide',
      label: 'Coverage',
      sub: 'Coast to coast network',
    },
    {
      icon: <Users size={28} />,
      value: '1,000+',
      label: 'Verified Cash Buyers',
      sub: 'Pre-screened & active',
    },
    {
      icon: <CheckCircle size={28} />,
      value: '15%',
      label: 'Fee Only When You Close',
      sub: 'Zero upfront cost',
    },
    {
      icon: <TrendingUp size={28} />,
      value: '20+',
      label: 'Active States',
      sub: 'And growing monthly',
    },
  ];

  return (
    <section id="stats" className="py-24 bg-navy-950 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500 rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="text-gold-400 font-semibold text-sm uppercase tracking-widest">
            By the Numbers
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3">
            Why Anchor Property Group
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`transition-all duration-700 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="bg-navy-900 border border-navy-700 hover:border-gold-500/50 rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 group">
                <div className="w-14 h-14 bg-navy-800 group-hover:bg-gold-500 rounded-xl flex items-center justify-center text-gold-400 group-hover:text-navy-950 mx-auto mb-5 transition-all duration-300">
                  {s.icon}
                </div>
                <div className="font-serif text-3xl font-bold text-gold-400 mb-1">{s.value}</div>
                <div className="text-white font-semibold text-sm mb-1">{s.label}</div>
                <div className="text-navy-400 text-xs">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { ref, visible } = useIntersection();

  return (
    <section id="contact" className="py-24 bg-white">
      <div ref={ref} className="max-w-4xl mx-auto px-6">
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-950 mt-3 mb-4">
            Contact Us
          </h2>
          <p className="text-navy-500 text-lg max-w-xl mx-auto">
            Have questions about our network or a deal you want to move? Reach out directly.
          </p>
        </div>

        <div
          className={`transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="bg-navy-950 rounded-3xl p-10 md:p-14 relative overflow-hidden">
            {/* Background texture */}
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg)',
              }}
            />
            <div className="relative z-10">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center group">
                  <div className="w-14 h-14 bg-gold-500/10 border border-gold-500/30 rounded-xl flex items-center justify-center text-gold-400 mx-auto mb-4 group-hover:bg-gold-500 group-hover:text-navy-950 group-hover:border-gold-500 transition-all duration-300">
                    <Users size={24} />
                  </div>
                  <div className="text-white font-semibold mb-1">Carson</div>
                  <div className="text-navy-400 text-sm">Point of Contact</div>
                </div>

                <a href="tel:8129728212" className="text-center group cursor-pointer">
                  <div className="w-14 h-14 bg-gold-500/10 border border-gold-500/30 rounded-xl flex items-center justify-center text-gold-400 mx-auto mb-4 group-hover:bg-gold-500 group-hover:text-navy-950 group-hover:border-gold-500 transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div className="text-white font-semibold mb-1 group-hover:text-gold-400 transition-colors">
                    812-972-8212
                  </div>
                  <div className="text-navy-400 text-sm">Call or Text</div>
                </a>

                <a href="mailto:anchorgroup02@gmail.com" className="text-center group cursor-pointer">
                  <div className="w-14 h-14 bg-gold-500/10 border border-gold-500/30 rounded-xl flex items-center justify-center text-gold-400 mx-auto mb-4 group-hover:bg-gold-500 group-hover:text-navy-950 group-hover:border-gold-500 transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div className="text-white font-semibold mb-1 group-hover:text-gold-400 transition-colors text-sm break-all">
                    anchorgroup02@gmail.com
                  </div>
                  <div className="text-navy-400 text-sm">Email Us</div>
                </a>
              </div>

              <div className="mt-10 pt-8 border-t border-white/10 text-center">
                <p className="text-navy-300 text-sm">
                  We typically respond within{' '}
                  <span className="text-gold-400 font-medium">24 hours</span>. For urgent deal
                  inquiries, please call directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-navy-800 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#hero" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center">
              <Anchor size={16} className="text-navy-950" strokeWidth={2.5} />
            </div>
            <span className="font-serif font-bold text-white">
              Anchor <span className="text-gold-400">Property</span> Group
            </span>
          </a>

          <div className="flex items-center gap-6 text-sm text-navy-400">
            <a href="#how-it-works" className="hover:text-gold-400 transition-colors">
              How It Works
            </a>
            <a href="#forms" className="hover:text-gold-400 transition-colors">
              Join Now
            </a>
            <a href="#contact" className="hover:text-gold-400 transition-colors">
              Contact
            </a>
          </div>

          <p className="text-navy-500 text-sm text-center md:text-right">
            &copy; {new Date().getFullYear()} Anchor Property Group LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <HowItWorks />
      <Forms />
      <Testimonials />
      <Stats />
      <Contact />
      <Footer />
    </div>
  );
}
