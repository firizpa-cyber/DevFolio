import { motion } from "framer-motion";
import { useScrollReveal } from "./useScrollReveal";

const timeline = [
  {
    year: "2024 — н.в.",
    role: "Fullstack Developer",
    company: "Фриланс",
    desc: "Разработка веб-приложений на React, Node.js и Express. Создание полнофункциональных систем аналитики и техподдержки."
  },
  {
    year: "2023 — 2024",
    role: "System Administrator & Network Engineer",
    company: "IT Infrastructure",
    desc: "Администрирование сетевой инфраструктуры, конфигурация Mikrotik, мониторинг сервисов, управление сетевыми ресурсами и обеспечение безопасности."
  },
  {
    year: "2022 — 2023",
    role: "Full-Stack Developer",
    company: "Web Solutions",
    desc: "Разработка и поддержка корпоративных веб-сайтов (robita.tj, shohin-bmt.tj), создание систем для бизнеса, интеграция с внешними API и базами данных."
  },
  {
    year: "2021 — 2022",
    role: "Junior Full-Stack Developer",
    company: "Университет",
    desc: "Создание дипломного проекта с полным стеком технологий, включая фронтенд на React и бэкенд на Node.js."
  },
];

const TimelineSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl font-mono font-bold mb-2">
            <span className="text-primary">//</span> ОПЫТ
          </h2>
          <div className="h-0.5 w-20 bg-primary mb-12 rounded-full" style={{ boxShadow: "0 0 10px hsl(var(--neon-cyan) / 0.6)" }} />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent" style={{ boxShadow: "0 0 8px hsl(var(--neon-cyan) / 0.4)" }} />

          <div className="space-y-10">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={visible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * i }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Dot */}
                <div className="absolute left-2.5 sm:left-4.5 top-2 w-3 h-3 rounded-full bg-primary animate-glow-pulse" />

                <div className="glass-card rounded-xl p-5">
                  <span className="font-mono text-xs text-primary">{item.year}</span>
                  <h3 className="font-mono font-bold text-lg mt-1">{item.role}</h3>
                  <p className="text-secondary text-sm font-mono">{item.company}</p>
                  <p className="text-muted-foreground text-sm mt-2">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
