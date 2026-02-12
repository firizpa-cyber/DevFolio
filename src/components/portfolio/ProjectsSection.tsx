import { motion } from "framer-motion";
import { useScrollReveal } from "./useScrollReveal";
import { ExternalLink, Github } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    title: "АНТ Lumier",
    desc: "Видеостриминговый сайт для компании АНТ с поддержкой трансляций, архива видео и интерактивным функционалом. Развернуто на Vercel.",
    tags: ["React", "Node.js", "Video Streaming", "Real-time"],
    color: "primary",
    github: "https://github.com/firizpa-cyber/pixelplay-core",
    demo: "https://antlumier.vercel.app/",
  },
  {
    title: "Система Аналитики ANT",
    desc: "Аналитическая платформа для компании АНТ с визуализацией данных и мониторингом метрик.",
    tags: ["React", "Express", "PostgreSQL", "Analytics"],
    color: "secondary",
    github: "https://github.com/Firuz1313/ant-v3-new",
  },
  {
    title: "DataBoard Analytics",
    desc: "Интерактивная аналитическая панель для обработки и визуализации больших объемов данных.",
    tags: ["React", "Node.js", "D3.js", "MongoDB"],
    color: "accent",
    github: "https://github.com/Firuz1313/DataHackKhuand",
  },
  {
    title: "Система Техподдержки",
    desc: "Платформа помощи клиентам с тикет-системой, чатом и базой знаний. Интегрирована с Vercel.",
    tags: ["React", "Node.js", "Socket.io", "Express"],
    color: "primary",
    github: "https://github.com/Firuz1313/ant-v3",
    demo: "https://ant-v3.vercel.app/",
  },
  {
    title: "Дипломный проект",
    desc: "Университетский проект с полным стеком разработки и документацией.",
    tags: ["React", "Node.js", "PostgreSQL", "Deployment"],
    color: "secondary",
    github: "https://github.com/firizpa-cyber/Diplomni",
  },
  {
    title: "Веб-сайты",
    desc: "Разработка и поддержка корпоративных веб-сайтов robita.tj и shohin-bmt.tj",
    tags: ["React", "Next.js", "SEO", "Responsive"],
    color: "accent",
  },
];

const colorClasses: Record<string, string> = {
  primary: "border-primary/30 hover:border-primary/60 hover:shadow-[0_0_30px_hsl(var(--neon-cyan)/0.15)]",
  secondary: "border-secondary/30 hover:border-secondary/60 hover:shadow-[0_0_30px_hsl(var(--neon-magenta)/0.15)]",
  accent: "border-accent/30 hover:border-accent/60 hover:shadow-[0_0_30px_hsl(var(--neon-violet)/0.15)]",
};

const tagColor: Record<string, string> = {
  primary: "border-primary/30 text-primary",
  secondary: "border-secondary/30 text-secondary",
  accent: "border-accent/30 text-accent",
};

const ProjectsSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl font-mono font-bold mb-2">
            <span className="text-primary">//</span> ПРОЕКТЫ
          </h2>
          <div className="h-0.5 w-20 bg-primary mb-12 rounded-full" style={{ boxShadow: "0 0 10px hsl(var(--neon-cyan) / 0.6)" }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className={`glass-card rounded-xl p-6 border transition-all duration-300 cursor-pointer group ${colorClasses[p.color]}`}
              style={{ perspective: "1000px" }}
              whileHover={{ rotateX: -2, rotateY: 3, scale: 1.02 }}
            >
              <h3 className="font-mono font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {p.tags.map((tag) => (
                  <span key={tag} className={`text-xs font-mono px-2 py-1 rounded border ${tagColor[p.color]}`}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 text-sm font-mono">
                    <Github size={16} /> Code
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 text-sm font-mono">
                    <ExternalLink size={16} /> Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
