import React, { useState } from "react";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Mountain,
  Leaf,
  Coffee,
  Waypoints,
  Bus,
  Car,
  Train,
} from "lucide-react";

// ---- Utility: Smooth scroll to anchors
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// ---- Reusable UI bits
const Section = ({ id, className = "", children }) => (
  <section
    id={id}
    className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 ${className}`}
  >
    {children}
  </section>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200">
    {children}
  </span>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 overflow-hidden ${className}`}
  >
    {children}
  </div>
);

const Img = ({ src, alt, className }) => (
  <img
    loading="lazy"
    src={src}
    alt={alt}
    className={`object-cover w-full h-full ${className}`}
  />
);

// ---- Data
const offers = [
  {
    title: "Nature Walks",
    desc: "Guided treks around Bor Tiger Reserve belt.",
    icon: <Leaf className="w-6 h-6" aria-hidden />,
    img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Agro Activities",
    desc: "Hands-on farming & orchard experiences.",
    icon: <Mountain className="w-6 h-6" aria-hidden />,
    img: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Relax & Rejuvenate",
    desc: "Poolside downtime & stargazing at night.",
    icon: <Coffee className="w-6 h-6" aria-hidden />,
    img: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Village Tours",
    desc: "Experience local life, food and culture.",
    icon: <Waypoints className="w-6 h-6" aria-hidden />,
    img: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1600&auto=format&fit=crop",
  },
];

const faqs = [
  {
    q: "What is Ekaant?",
    a: "Ekaant is an agro-tourism retreat nestled near Bor Tiger Reserve, Maharashtra. We offer nature-forward stays and immersive rural experiences.",
  },
  {
    q: "Do you allow families?",
    a: "Absolutely. We are family-friendly with spaces for kids and elders, and a peaceful ambience for everyone.",
  },
  {
    q: "How to get there?",
    a: "We are accessible by road from Wardha/Nagpur. The nearest railway station is Wardha; the closest airport is Nagpur.",
  },
  {
    q: "Is there a swimming pool?",
    a: "Yes, a clean, well-maintained pool is available for in-house guests only.",
  },
];

const travel = [
  {
    label: "By Road",
    icon: <Car />,
    tips: ["Wardha – 30 km", "Nagpur – 85 km", "Good internal village roads"],
  },
  { label: "By Rail", icon: <Train />, tips: ["Wardha Jn – 30 km", "Nagpur – 90 km"] },
  { label: "By Air", icon: <Bus />, tips: ["Nagpur Airport – ~95 km", "Taxis available"] },
];

export default function EkaantHome() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <div className="min-h-screen bg-[#F5F7F2] text-gray-800 font-sans">
      {/* Navbar */}
      <header className="bg-white shadow-sm fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-green-800">Ekaant</h1>
          <nav className="hidden md:flex space-x-8">
            {["about", "offers", "reach", "faq", "contact"].map((id) => (
              <button
                key={id}
                onClick={() => scrollToId(id)}
                className="text-gray-700 hover:text-green-700"
              >
                {id.toUpperCase()}
              </button>
            ))}
          </nav>
          <button
            className="md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden bg-white shadow-lg">
            {["about", "offers", "reach", "faq", "contact"].map((id) => (
              <button
                key={id}
                onClick={() => {
                  scrollToId(id);
                  setMobileOpen(false);
                }}
                className="block w-full px-4 py-2 text-left hover:bg-gray-100"
              >
                {id.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <div className="pt-20 relative h-[60vh] sm:h-[80vh]">
        <Img
          src="https://images.unsplash.com/photo-1508780709619-79562169bc64?q=80&w=1600&auto=format&fit=crop"
          alt="Hero"
          className="w-full h-full absolute inset-0"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white text-center px-4">
            Welcome to Ekaant – Agro Tourism Retreat near Bor Tiger Reserve
          </h2>
        </div>
      </div>

      {/* About Us */}
      <Section id="about" className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-2xl font-bold text-green-900 mb-4">About Us</h3>
          <p className="text-gray-700 leading-relaxed">
            Ekaant is your escape into nature. Nestled close to Bor Tiger Reserve
            in Maharashtra, we blend rustic charm with modern comfort. Our
            retreat offers immersive agro-activities, nature walks, and peaceful
            stays surrounded by greenery.
          </p>
        </div>
        <Card>
          <Img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop"
            alt="About"
            className="h-64 md:h-full"
          />
        </Card>
      </Section>

      {/* Offers */}
      <Section id="offers">
        <h3 className="text-2xl font-bold text-green-900 mb-8 text-center">
          What We Offer
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((o, idx) => (
            <Card key={idx} className="hover:shadow-lg transition">
              <Img src={o.img} alt={o.title} className="h-40" />
              <div className="p-4 space-y-2">
                <div className="flex items-center space-x-2 text-green-700">
                  {o.icon}
                  <h4 className="font-semibold">{o.title}</h4>
                </div>
                <p className="text-sm text-gray-600">{o.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Travel */}
      <Section id="reach">
        <h3 className="text-2xl font-bold text-green-900 mb-8 text-center">
          How to Reach
        </h3>
        <div className="grid sm:grid-cols-3 gap-6">
          {travel.map((t, idx) => (
            <Card key={idx} className="p-6 text-center">
              <div className="flex justify-center mb-2 text-green-700">
                {t.icon}
              </div>
              <h4 className="font-semibold">{t.label}</h4>
              <ul className="mt-2 text-sm text-gray-600 space-y-1">
                {t.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <h3 className="text-2xl font-bold text-green-900 mb-8 text-center">
          FAQ
        </h3>
        <div className="space-y-4">
          {faqs.map((f, idx) => (
            <Card key={idx} className="p-4">
              <button
                className="flex justify-between items-center w-full text-left font-medium"
                onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
              >
                {f.q}
                <ChevronDown
                  className={`w-5 h-5 transition ${
                    faqOpen === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {faqOpen === idx && (
                <p className="mt-2 text-gray-600 text-sm">{f.a}</p>
              )}
            </Card>
          ))}
        </div>
      </Section>

      {/* Footer */}
     <footer className="bg-[#0F2E1D] text-white py-10">
  <Section className="flex flex-col md:flex-row justify-between gap-8">
    <div className="text-lg font-light leading-relaxed">
      WE’D LOVE TO HELP YOU <br /> PLAN YOUR PEACEFUL ESCAPE.
    </div>
    <div className="text-sm space-y-2">
      <p><strong>CALL/WHATSAPP:</strong> +91 9988776655</p>
      <p><strong>EMAIL:</strong> ekaant@neave.tech</p>
      <p><strong>INSTAGRAM:</strong> ekaant</p>
      <p><strong>LOCATION:</strong> Near Bor Tiger Reserve,<br/> Wardha, Maharashtra</p>
    </div>
  </Section>
</footer>
    </div>
  );
}
