import { Layout, Sparkles, ShoppingBag, Cpu, Zap, ArrowRight } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Layout,
      title: "Responsive Frontend Web Development",
      description:
        "Building clean, mobile-first, and accessible websites using semantic HTML5, modern CSS3, Tailwind CSS, and JavaScript that look great on every screen size.",
      highlights: [
        "Pixel-accurate, responsive layouts for mobile, tablet & desktop",
        "Clean, maintainable code structure with reusable components",
        "Fast-loading static & dynamic web pages hosted on GitHub Pages / Vercel",
      ],
      badge: "Core Strength",
    },
    {
      icon: Sparkles,
      title: "Interactive React & Animated Interfaces",
      description:
        "Crafting modern, engaging user experiences with React, Tailwind CSS, and smooth scroll-driven animations that elevate brand presentation.",
      highlights: [
        "Smooth UI transitions and interactive component states",
        "Modern dark-mode and glassmorphism interface styling",
        "Performance-focused frontend architecture with Vite & React",
      ],
      badge: "Modern UI/UX",
    },
    {
      icon: ShoppingBag,
      title: "E-Commerce & Business Storefronts",
      description:
        "Developing structured online store layouts and business websites featuring product showcases, shopping cart flows, and customer inquiry pages.",
      highlights: [
        "Multi-page storefront layouts (Catalog, Product Details, Cart & Auth UI)",
        "User-friendly navigation and clear call-to-action flows",
        "Tailored digital presence for small businesses and local brands",
      ],
      badge: "Business Solutions",
    },
    {
      icon: Cpu,
      title: "AI-Assisted Prototyping & Web Solutions",
      description:
        "Applying FDE-minded problem solving and AI-native development workflows to rapidly turn business ideas into functional web prototypes.",
      highlights: [
        "Translating real-world requirements into structured web solutions",
        "Rapid UI prototyping, debugging, and iterative improvements",
        "Cross-cultural communication in English, Arabic, Bengali & Hindi/Urdu",
      ],
      badge: "FDE Mindset",
    },
  ];

  return (
    <section id="services" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <Zap className="w-3.5 h-3.5" />
            Solutions & Services
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            How I Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">Help You</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Combining clean frontend engineering, structured problem-solving, and AI-driven workflows to build impactful digital experiences.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl bg-zinc-900/60 border border-white/10 p-8 hover:border-cyan-500/40 hover:bg-zinc-900/90 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                    {srv.description}
                  </p>

                  <div className="mt-6 space-y-2 border-t border-white/5 pt-5">
                    {srv.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors"
                  >
                    <span>Discuss a Project</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
