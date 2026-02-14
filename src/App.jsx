import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Sparkles,
  Sun,
  Building2,
  Home,
  Droplets,
  Star,
  ArrowRight,
  ShieldCheck,
  Clock,
  Users,
  Send,
  Loader2
} from 'lucide-react';

// --- Assets & Data ---

const SERVICE_AREAS = [
  "Escondido", "Coronado", "Del Mar", "La Jolla", "Solana Beach",
  "Encinitas", "Carlsbad", "Oceanside", "San Marcos", "Vista",
  "Poway", "Rancho Santa Fe", "San Diego"
];

const TESTIMONIALS = [
  // Original Reviews
  {
    name: "Makendra S.",
    location: "San Diego, CA",
    text: "The tech who came to our house was so friendly and helpful. He worked super efficiently. So nice to have a company with amazing employees!",
    rating: 5
  },
  {
    name: "Jennifer C.",
    location: "Escondido, CA",
    text: "My favorite window cleaning company. Wonderful job every time, reasonable pricing. Fast, efficient, and sparkly windows.",
    rating: 5
  },
  {
    name: "Talia S.",
    location: "San Diego, CA",
    text: "From the time I called to schedule to the appointment end, I was impressed. I'll definitely be using Window Magic again.",
    rating: 5
  },
  // New Reviews
  {
    name: "Sarah L.",
    location: "Carlsbad, CA",
    text: "Window Magic did an incredible job on our two-story home. The team was professional, punctual, and left our windows spotless. Highly recommend!",
    rating: 5
  },
  {
    name: "Mike R.",
    location: "Poway, CA",
    text: "I've used several window cleaners in San Diego, but none compare to these guys. They even cleaned the tracks and screens perfectly.",
    rating: 5
  },
  {
    name: "David K.",
    location: "Oceanside, CA",
    text: "Great service and fair prices. My solar panels are producing more power now after their cleaning. Thank you Window Magic!",
    rating: 5
  },
  {
    name: "Emily W.",
    location: "Del Mar, CA",
    text: "Prompt, polite, and perfect results. The view from my living room has never been better. Will book again next season.",
    rating: 5
  }
];

const SERVICES = [
  {
    id: 'residential',
    title: "Residential Window Cleaning",
    shortTitle: "Residential",
    description: "Premium interior & exterior window cleaning, screen cleaning, and hard water removal for San Diego homes.",
    details: {
      text: "Window Magic has been the premier residential window washer for Escondido and San Diego since 1986. We strive to provide the highest quality window cleaning services in San Diego County. Our team is fully trained, background-checked, and equipped to handle hard-to-reach windows, ensuring your home shines.",
      list: [
        "Interior & Exterior Window Washing",
        "Professional Screen Cleaning",
        "Hard Water Stain Removal",
        "High/Vaulted Ceiling Windows",
        "Move-in / Move-out Cleaning",
        "Recurring Maintenance Plans",
        "San Diego & North County Coverage"
      ]
    },
    icon: <Home className="w-8 h-8" />,
    smallIcon: <Home className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'commercial',
    title: "Commercial Window Cleaning",
    shortTitle: "Commercial",
    description: "Reliable window washing for storefronts, offices, and low-rise buildings across San Diego County.",
    details: {
      text: "First impressions matter. Window Magic provides professional commercial window cleaning that helps San Diego businesses shine. From retail storefronts in Escondido to office parks in Carlsbad, we deliver consistent, streak-free results. We are fully licensed and insured for your peace of mind.",
      list: [
        "Low-rise Commercial Buildings",
        "Routine Maintenance Contracts",
        "Storefronts & Retail Display Windows",
        "Awning Cleaning & Care",
        "HOA & Property Management Services",
        "Government Contract Work"
      ]
    },
    icon: <Building2 className="w-8 h-8" />,
    smallIcon: <Building2 className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'solar',
    title: "Solar Panel Cleaning",
    shortTitle: "Solar Panels",
    description: "Maximize energy output with professional solar panel cleaning in Escondido and San Diego.",
    details: {
      text: "Dirty solar panels can lose up to 25% efficiency. Our specialized solar panel cleaning service in San Diego removes dust, pollen, and bird debris to ensure your system operates at peak performance. Recommended every 3-6 months depending on your location in the county.",
      list: [
        "Increases Energy Efficiency",
        "De-ionized Water for Spot-Free Clean",
        "Scratch-Free Brush Technology",
        "Scheduled Maintenance Plans",
        "Protects Your Solar Investment"
      ]
    },
    icon: <Sun className="w-8 h-8" />,
    smallIcon: <Sun className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'gutter',
    title: "Gutter Cleaning Services",
    shortTitle: "Gutters",
    description: "Protect your property from water damage with expert gutter and downspout cleaning.",
    details: {
      text: "Clogged gutters can lead to serious foundation damage, especially during San Diego's rainy season. Window Magic provides thorough gutter cleaning to ensure proper drainage. We remove leaves, debris, and buildup from gutters and downspouts for homes and businesses.",
      list: [
        "Complete Debris Removal",
        "Downspout Flushing & Testing",
        "Prevents Water Damage",
        "Roof Debris Clearing",
        "Safe & Efficient Service",
        "Essential for Fire Safety"
      ]
    },
    icon: <Droplets className="w-8 h-8" />,
    smallIcon: <Droplets className="w-5 h-5" />,
    image: "https://cdn.prod.website-files.com/5e444a72efc5ac2e1e63b12f/5e44747d4b41dc9550fa90a7_gutter-cleaning.jpg"
  }
];

// --- Components ---

const QuoteModal = ({ isOpen, onClose }) => {
  const [selectedServices, setSelectedServices] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setIsSuccess(false);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  const toggleService = (id) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter(s => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Close modal after showing success message for a bit
      setTimeout(() => {
        onClose();
        setSelectedServices([]);
      }, 2000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60]"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="bg-slate-50 px-8 py-6 border-b border-slate-100 flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Get Your Free Estimate</h2>
                  <p className="text-slate-500 text-sm mt-1">Fill out the form below and we'll get back to you shortly.</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-8 overflow-y-auto custom-scrollbar">
                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Request Sent!</h3>
                    <p className="text-slate-600">Thank you for contacting Window Magic. We'll be in touch soon!</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Service Selection */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3">What services do you need?</label>
                      <div className="grid grid-cols-2 gap-3">
                        {SERVICES.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.id)}
                            className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${selectedServices.includes(service.id)
                              ? 'border-sky-500 bg-sky-50 text-sky-700 ring-1 ring-sky-500'
                              : 'border-slate-200 hover:border-sky-300 hover:bg-slate-50 text-slate-600'
                              }`}
                          >
                            <div className={`${selectedServices.includes(service.id) ? 'text-sky-600' : 'text-slate-400'
                              }`}>
                              {service.smallIcon}
                            </div>
                            <span className="font-medium text-sm">{service.shortTitle}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">First Name <span className="text-red-500">*</span></label>
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Last Name <span className="text-red-500">*</span></label>
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="Doe" />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Phone <span className="text-red-500">*</span></label>
                        <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="(760) 555-0123" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Email <span className="text-red-500">*</span></label>
                        <input required type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="john@example.com" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Property Address</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="123 Street Name, City, Zip" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Additional Details</label>
                      <textarea rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all resize-none" placeholder="Anything else we should know?" />
                    </div>

                    <div className="pt-2">
                      <button
                        disabled={isSubmitting}
                        className="w-full bg-sky-600 hover:bg-sky-500 disabled:bg-sky-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-sky-900/10 transition-all flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                        {isSubmitting ? 'Sending...' : 'Get My Free Estimate'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-sky-500 p-2 rounded-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            Window<span className="text-sky-500">Magic</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'About', 'Reviews', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium hover:text-sky-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-200'
                }`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={onOpenQuote}
            className="bg-sky-500 hover:bg-sky-400 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            (760) 509-2639
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-sky-500"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col items-center">
              {['Services', 'About', 'Reviews', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-slate-600 font-medium text-lg"
                >
                  {item}
                </a>
              ))}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full bg-sky-500 text-white py-3 rounded-xl font-bold"
              >
                Get Instant Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onOpenQuote }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://plus.unsplash.com/premium_photo-1763018846443-346698c65f57?q=80&w=2066&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Clean modern home interior in San Diego"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-white text-sm font-medium tracking-wide">San Diego's Trusted Window Cleaners Since 1986</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              See the world <br />
              <span className="text-sky-400">clearly again.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-light leading-relaxed">
              Experience the difference of a professional touch. We bring clarity to homes and businesses across <strong>Escondido, San Diego, and North County</strong> with premium window, solar, and gutter cleaning services.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onOpenQuote}
                className="bg-sky-500 hover:bg-sky-400 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-sky-900/20 hover:scale-105 flex items-center justify-center gap-2"
              >
                Insta Quote
                <ArrowRight className="w-5 h-5" />
              </button>
              <a href="tel:7605092639" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                (760) 509-2639
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  const features = [
    { icon: <ShieldCheck />, text: "Licensed & Insured" },
    { icon: <Users />, text: "Locally Owned Team" },
    { icon: <Clock />, text: "On-Time Guarantee" },
    { icon: <Star />, text: "5-Star SD Reviews" },
  ];

  return (
    <div className="bg-white py-12 border-b border-slate-100 relative z-20 -mt-8 mx-4 md:mx-auto max-w-7xl rounded-2xl shadow-xl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8">
        {features.map((feature, idx) => (
          <div key={idx} className="flex flex-col items-center text-center gap-3">
            <div className="bg-sky-50 text-sky-600 p-3 rounded-full">
              {React.cloneElement(feature.icon, { className: "w-6 h-6" })}
            </div>
            <span className="font-semibold text-slate-700">{feature.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ServiceCard = ({ service, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef(null);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cardRef.current && !cardRef.current.contains(event.target)) {
        setIsFlipped(false);
      }
    };

    if (isFlipped) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isFlipped]);

  return (
    <div className="h-[520px] perspective-1000" ref={cardRef}>
      <motion.div
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, animationDirection: "normal" }}
        className="w-full h-full relative preserve-3d cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front */}
        <div
          className="absolute inset-0 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="h-48 overflow-hidden relative">
            <div className="absolute inset-0 bg-slate-900/10 transition-colors z-10" />
            <img
              src={service.image}
              alt={service.title + " in San Diego"}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-lg z-20 shadow-sm text-sky-600">
              {service.icon}
            </div>
          </div>
          <div className="p-6 flex flex-col h-[calc(100%-12rem)] justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm mb-4">{service.description}</p>
            </div>
            <button
              className="text-sky-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all text-sm mt-auto pointer-events-none"
            >
              Learn more <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 bg-slate-900 text-white rounded-2xl overflow-hidden shadow-xl p-6 flex flex-col"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="flex justify-between items-start mb-4 relative z-50">
            <div className="bg-sky-500/20 p-2 rounded-lg text-sky-400">
              {service.icon}
            </div>
          </div>

          <h3 className="text-xl font-bold mb-3 text-sky-400">{service.title}</h3>

          <div className="overflow-y-auto pr-2 custom-scrollbar flex-grow">
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              {service.details.text}
            </p>
            <ul className="space-y-2 pb-6">
              {service.details.list.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sky-600 font-semibold tracking-wider uppercase text-sm">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">Complete Exterior Care</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            We don't just clean windows; we protect your investment. Serving Escondido and all of San Diego County.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={idx} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-sky-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />

            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1648221350871-e3ae3c8d0f58?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGZhbWlseSUyMHBob3RvfGVufDB8fDB8fHww"
                alt="Window Magic Family Team in Escondido"
                className="w-full object-cover"
              />
            </div>
            {/* Float Card */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block border border-slate-100">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-green-100 p-2 rounded-full text-green-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Background Checked</p>
                  <p className="text-xs text-slate-500">For your peace of mind</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:w-1/2">
            <span className="text-sky-600 font-semibold tracking-wider uppercase text-sm">Our Story</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-2 mb-6">Family Owned & Operated Since 1986</h2>
            <div className="prose prose-lg text-slate-600">
              <p className="mb-4">
                Window Magic began with a simple mission: give San Diego customers the best window cleaning service for a fair price. We know that satisfied customers are the key to any successful business.
              </p>
              <p className="mb-6">
                Our screening process for hiring is stringent. Every technician passes a comprehensive background check and completes our rigorous in-house training program. When we step onto your property in Escondido, Carlsbad, or San Diego, we treat it with the same respect we would our own.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="flex flex-col gap-2">
                <h4 className="text-4xl font-bold text-slate-900">35+</h4>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">Years in San Diego</p>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-4xl font-bold text-slate-900">10k+</h4>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ReviewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Get current 3 reviews to display (looping)
  const getVisibleReviews = () => {
    const reviews = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % TESTIMONIALS.length;
      reviews.push({ ...TESTIMONIALS[index], key: index }); // unique key based on index
    }
    return reviews;
  };

  const visibleReviews = getVisibleReviews();

  return (
    <section id="reviews" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20">
        <div className="absolute -top-[50%] -left-[20%] w-[1000px] h-[1000px] rounded-full bg-sky-500 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-sky-400 font-semibold tracking-wider uppercase text-sm">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2">What Your Neighbors Say</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
            </div>
            <span className="font-medium text-slate-300">5.0 Average Rating in San Diego</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {visibleReviews.map((review, idx) => (
              <motion.div
                key={`${review.name}-${review.key}`} // Composite key to ensure animations trigger correctly
                layout
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-colors h-full flex flex-col"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-sky-400 fill-sky-400" />
                  ))}
                </div>
                <p className="text-slate-300 italic mb-6 leading-relaxed flex-grow">"{review.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-bold shrink-0">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{review.name}</h4>
                    <p className="text-xs text-slate-400">{review.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center mt-12 gap-2">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-sky-500 w-8' : 'bg-slate-600 hover:bg-slate-500'}`}
              aria-label={`Go to review slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <span className="text-sky-600 font-semibold tracking-wider uppercase text-sm">Contact Us</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-2 mb-6">Let's Clear Things Up</h2>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              Ready to see the difference? Reach out today for a free estimate or to schedule your window cleaning service in San Diego. We're here to make your home shine.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-sky-100 p-3 rounded-full text-sky-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Our Location</h4>
                  <p className="text-slate-600">740 Metcalf St, Suite 17<br />Escondido, CA 92025</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-sky-100 p-3 rounded-full text-sky-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Phone Number</h4>
                  <a href="tel:7605092639" className="text-slate-600 hover:text-sky-500 transition-colors">(760) 509-2639</a>
                  <p className="text-sm text-slate-500 mt-1">Mon-Fri from 8am to 5pm</p>
                </div>
              </div>
              {/* Email Section Removed as requested */}
            </div>

            {/* Map Embed */}
            <div className="mt-12 w-full h-64 bg-slate-100 rounded-2xl overflow-hidden shadow-sm border border-slate-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3343.832962450868!2d-117.09886402432047!3d33.11100527352611!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dbf4af1a634423%3A0x66c841f3d3b7640f!2s740%20Metcalf%20St%20%2317%2C%20Escondido%2C%20CA%2092025!5e0!3m2!1sen!2sus!4v1709500000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Window Magic Escondido Location"
              />
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />

            <h3 className="text-2xl font-bold text-slate-900 mb-6 relative z-10">Send Us a Message</h3>
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all bg-white" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all bg-white" placeholder="Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all bg-white" placeholder="john@example.com" />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all bg-white" placeholder="(555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Service Needed</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all bg-white text-slate-600">
                    <option>Residential Cleaning</option>
                    <option>Commercial Cleaning</option>
                    <option>Solar Panel Cleaning</option>
                    <option>Gutter Cleaning</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all bg-white resize-none" placeholder="Tell us about your project..." />
              </div>

              <button className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-sky-900/10 hover:shadow-sky-900/20 transition-all flex items-center justify-center gap-2">
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const CtaSection = ({ onOpenQuote }) => {
  return (
    <section className="py-24 bg-sky-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready for sparkling clean windows in San Diego?</h2>
        <p className="text-sky-100 text-lg mb-10 max-w-2xl mx-auto">
          Get a free, no-obligation quote in minutes. We stand behind our work with a 100% satisfaction guarantee.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={onOpenQuote}
            className="bg-white text-sky-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            Get Instant Quote
          </button>
          <a href="tel:7605092639" className="bg-sky-700 text-white border border-sky-500 px-8 py-4 rounded-xl font-bold text-lg hover:bg-sky-800 transition-all flex items-center justify-center gap-2">
            <Phone className="w-5 h-5" />
            Call (760) 509-2639
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-sky-500 p-1.5 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Window<span className="text-sky-500">Magic</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Professional window cleaning services for San Diego County since 1986. Licensed, insured, and committed to excellence.
            </p>
            <div className="flex gap-4">
              {['Facebook', 'Instagram', 'Yelp'].map((social) => (
                <a key={social} href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all">
                  <span className="sr-only">{social}</span>
                  <ArrowRight className="w-4 h-4 -rotate-45" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6">Services</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-sky-400 transition-colors">Residential Window Cleaning</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Commercial Window Cleaning</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Solar Panel Cleaning</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Gutter Cleaning</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Pressure Washing</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-500 shrink-0" />
                <span>740 Metcalf St, Suite 17<br />Escondido, CA 92025</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-sky-500 shrink-0" />
                <span>(760) 509-2639</span>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-white font-bold mb-6">Service Areas</h3>
            <div className="flex flex-wrap gap-2">
              {SERVICE_AREAS.slice(0, 8).map((area) => (
                <span key={area} className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300 border border-slate-700">
                  {area}
                </span>
              ))}
              <span className="text-xs text-sky-500 cursor-pointer hover:underline">+ View all areas</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Window Magic Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const openQuote = () => setIsQuoteOpen(true);
  const closeQuote = () => setIsQuoteOpen(false);

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 selection:bg-sky-200 selection:text-sky-900">
      <Navbar onOpenQuote={openQuote} />
      <Hero onOpenQuote={openQuote} />
      <TrustBar />
      <ServicesSection />
      <AboutSection />
      <ReviewsSection />
      <ContactSection />
      <CtaSection onOpenQuote={openQuote} />
      <Footer />
      <QuoteModal isOpen={isQuoteOpen} onClose={closeQuote} />
    </div>
  );
};

export default App;
