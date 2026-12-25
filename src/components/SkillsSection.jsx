import { useState } from "react";
import { Cpu, Layout, Sparkles, BrainCircuit, Wrench } from "lucide-react";

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend Core", icon: Layout },
    { id: "react", label: "React & UI", icon: Sparkles },
    { id: "fde", label: "AI & FDE Track", icon: BrainCircuit },
    { id: "tools", label: "Tools & Workflow", icon: Wrench },
  ];

  const skillGroups = [
    {
      category: "frontend",
      title: "Frontend Core",
      icon: Layout,
      color: "from-cyan-500/20 to-blue-500/10",
      borderColor: "hover:border-cyan-500/40",
      skills: [
        { name: "HTML5 & Semantic Web", level: "Proficient", desc: "Accessible structure, clean markup, SEO-friendly tags" },
        { name: "CSS3 & Flexbox/Grid", level: "Proficient", desc: "Modern layouts, custom styling, multi-column designs" },
        { name: "Tailwind CSS", level: "Proficient", desc: "Utility-first styling, dark themes, rapid UI building" },
        { name: "JavaScript (ES6+)", level: "Growing", desc: "DOM manipulation, interactive logic, modern syntax" },
        { name: "Responsive Design", level: "Proficient", desc: "Mobile-first viewports, cross-device compatibility" },
        { name: "UI Typography & Layout", level: "Proficient", desc: "Clean visual hierarchy and readable web formatting" },
      ],
    },
    {
      category: "react",
      title: "React & Modern Web UI",
      icon: Sparkles,
      color: "from-emerald-500/20 to-teal-500/10",
      borderColor: "hover:border-emerald-500/40",
      skills: [
        { name: "React", level: "Building", desc: "Component-based UI, props, state hooks, JSX architecture" },
        { name: "Vite Bundler", level: "Proficient", desc: "Fast development server, project setup, production builds" },
        { name: "GSAP & ScrollTrigger", level: "Hands-On", desc: "Scroll-linked animations and interactive canvas sequences" },
        { name: "Motion & Lenis", level: "Hands-On", desc: "Smooth scrolling experience and fluid UI transitions" },
      ],
    },
    {
      category: "fde",
      title: "AI-Native & Full Stack Track",
      icon: BrainCircuit,
      color: "from-purple-500/20 to-indigo-500/10",
      borderColor: "hover:border-purple-500/40",
      skills: [
        { name: "AI-Assisted Engineering", level: "Active", desc: "Prompt-driven debugging, rapid prototyping, code review" },
        { name: "FDE Problem Solving", level: "In Progress", desc: "Translating real business needs into web solutions" },
        { name: "Next.js & Node.js", level: "Roadmap", desc: "Full-stack web architecture & API integration (2027 Track)" },
        { name: "Python & Databases", level: "Roadmap", desc: "Backend logic, FastAPI, and structured data handling" },
      ],
    },
    {
      category: "tools",
      title: "Developer Tools & Soft Skills",
      icon: Wrench,
      color: "from-amber-500/20 to-orange-500/10",
      borderColor: "hover:border-amber-500/40",
      skills: [
        { name: "Git & GitHub", level: "Proficient", desc: "Repositories, commits, GitHub Pages live deployment" },
        { name: "VS Code & Terminal", level: "Proficient", desc: "CLI workflows, extensions, FFmpeg & automation scripts" },
        { name: "Multilingual Fluency", level: "4 Languages", desc: "English, Arabic, Bengali, and Hindi/Urdu communication" },
        { name: "Operational Discipline", level: "2+ Yrs Exp", desc: "Systematic auditing & precision from HSE leadership" },
      ],
    },
  ];

  const filteredGroups =
    activeCategory === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.category === activeCategory);

  return (
    <section id="skills" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5" />
            Technical Arsenal
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">Technologies</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            My current frontend toolkit, developer workflow, and full-stack engineering roadmap.
          </p>

          {/* Interactive Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? "bg-cyan-400 text-black shadow-lg shadow-cyan-400/25 scale-105"
                    : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredGroups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <div
                key={idx}
                className={`rounded-2xl bg-zinc-900/60 border border-white/10 p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 ${group.borderColor} group`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {group.title}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {group.skills.length} core areas
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {group.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3.5 rounded-xl bg-black/40 border border-white/5 hover:border-cyan-500/20 hover:bg-black/60 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-zinc-200">
                          {skill.name}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 shrink-0 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-snug">
                        {skill.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
