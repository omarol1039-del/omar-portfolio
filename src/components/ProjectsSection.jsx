import { useState } from "react";
import { FolderGit2, ExternalLink, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";

export default function ProjectsSection() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: "hridoy-ecommerce",
      title: "Hridoy Electronic & Electric - E-Commerce Web App",
      category: "frontend",
      categoryLabel: "Full E-Commerce Frontend",
      tagline: "Multi-page electronics storefront with shopping cart & user auth UI",
      description:
        "A responsive e-commerce frontend web application built for 'Hridoy Electronic & Electric' using HTML5, CSS3, and JavaScript. Features product catalogs, interactive shopping cart layouts, user authentication pages, and customer support flows.",
      features: [
        "Complete multi-page architecture (Home, Product Details, Cart, Profile, Login & Register)",
        "Responsive product cards with pricing, ratings, badges, and Add-to-Cart actions",
        "Structured shopping cart layout separating order items from checkout options",
        "Interactive JavaScript functionality and clean mobile-friendly CSS styling",
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "E-Commerce"],
      github: "https://github.com/omarol1039-del/E-Commerce",
      demo: "https://github.com/omarol1039-del/E-Commerce",
      accent: "from-cyan-500/20 to-blue-500/5",
      badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
    },
    {
      id: "tailwind-profile-card",
      title: "Responsive Developer Profile Card",
      category: "frontend",
      categoryLabel: "Live • Tailwind CSS",
      tagline: "Clean, interactive UI component built with HTML5 & Tailwind CSS",
      description:
        "A responsive, mobile-first developer profile card showcasing modern utility-first styling, smooth hover micro-interactions, and accessible focus states—deployed live on GitHub Pages.",
      features: [
        "Responsive layout adapting seamlessly from mobile to desktop viewports",
        "Smooth image scale animation and ring highlight effects on hover",
        "Accessible focus rings and interactive button transitions",
        "Hosted and deployed live via GitHub Pages",
      ],
      tech: ["HTML5", "Tailwind CSS", "Responsive UI", "GitHub Pages"],
      github: "https://github.com",
      demo: "https://github.io",
      accent: "from-teal-500/20 to-emerald-500/5",
      badgeColor: "bg-teal-500/10 text-teal-300 border-teal-500/30",
    },
    {
      id: "obbyokto-pandulipi",
      title: "Obbyokto Onubhober Pandulipi - Digital Edition",
      category: "literary",
      categoryLabel: "Author & Web Formatting",
      tagline: "Original 15-chapter Bengali novel structured for digital reading",
      description:
        "An original literary work (~80,000 words across 15 chapters) authored by Md. Omar Hasan, organized and version-controlled on GitHub with clean digital formatting for readers.",
      features: [
        "Complete 15-chapter narrative structured for clean digital presentation",
        "Version-controlled manuscript and web formatting workflow on GitHub",
        "Typography-focused layout design for comfortable long-form reading",
        "Combines creative storytelling with structured technical documentation",
      ],
      tech: ["Creative Writing", "HTML & CSS Formatting", "Git & GitHub", "Digital Publishing"],
      github: "https://github.com.",
      demo: "https://github.com.",
      accent: "from-blue-500/20 to-indigo-500/5",
      badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/30",
    },
    {
      id: "animated-portfolio",
      title: "Interactive Scroll-Driven Developer Portfolio",
      category: "react",
      categoryLabel: "React & Animation",
      tagline: "60FPS scroll-linked canvas animation with Lenis, GSAP & React",
      description:
        "The personal portfolio site you are exploring right now! Customized and engineered with hardware-accelerated frame sequencing, smooth inertia scrolling, and a responsive dark-glass UI.",
      features: [
        "Scroll-linked WebP frame playback powered by GSAP ScrollTrigger",
        "Smooth inertia scrolling experience integrated with Lenis",
        "Responsive multi-section layout with interactive filtering and contact form",
        "Modern dark UI built with React, Tailwind CSS, and Motion",
      ],
      tech: ["React", "Tailwind CSS", "GSAP", "Lenis", "Motion", "Vite"],
      github: "https://github.com/omarol1039-del",
      demo: "#",
      accent: "from-purple-500/20 to-pink-500/5",
      badgeColor: "bg-purple-500/10 text-purple-300 border-purple-500/30",
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 bg-black relative border-t border-white/5">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            Selected Portfolio
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">Projects</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            A showcase of real-world frontend web applications, live Tailwind UI components, and creative works built by Md. Omar Hasan.
          </p>

          {/* Filter Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {[
              { id: "all", label: "All Projects" },
              { id: "frontend", label: "Frontend & UI" },
              { id: "react", label: "React & Animation" },
              { id: "literary", label: "Literary & Web" },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  filter === btn.id
                    ? "bg-cyan-400 text-black shadow-lg shadow-cyan-400/25 scale-105"
                    : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between rounded-3xl bg-zinc-900/60 border border-white/10 overflow-hidden backdrop-blur-sm hover:border-cyan-500/40 hover:bg-zinc-900/90 transition-all duration-300 group shadow-2xl"
            >
              {/* Card Header & Preview Banner */}
              <div className={`p-6 sm:p-8 bg-gradient-to-br ${project.accent} border-b border-white/5 relative`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${project.badgeColor}`}>
                    {project.categoryLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-full bg-black/40 text-zinc-300 hover:text-white hover:bg-black/80 transition-colors border border-white/10"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-full bg-black/40 text-zinc-300 hover:text-white hover:bg-black/80 transition-colors border border-white/10"
                      title="Live Demo / Repository"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-cyan-200/80 font-medium">
                  {project.tagline}
                </p>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="mt-5 space-y-2.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Key Capabilities:
                    </div>
                    {project.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Chips & CTA */}
                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <a
                      href={project.demo !== "#" ? project.demo : project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <span>{project.demo.includes("github.io") ? "View Live Project" : "Explore Repository"}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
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
