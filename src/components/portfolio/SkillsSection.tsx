import { motion } from "framer-motion";
import { useScrollReveal } from "./useScrollReveal";

const skillGroups = [
  {
    title: "Frontend",
    color: "neon-cyan",
    skills: [
      { name: "React", level: 58 },
      { name: "TypeScript", level: 55 },
      { name: "Tailwind CSS", level: 59 },
      { name: "Vue.js", level: 52 },
      { name: "Framer Motion", level: 54 },
    ],
  },
  {
    title: "Backend",
    color: "neon-magenta",
    skills: [
      { name: "Node.js", level: 57 },
      { name: "Express.js", level: 56 },
      { name: "REST API", level: 59 },
      { name: "MySQL", level: 54 },
      { name: "PostgreSQL", level: 53 },
    ],
  },
  {
    title: "DevOps & Tools",
    color: "neon-violet",
    skills: [
      { name: "Docker", level: 51 },
      { name: "Git", level: 58 },
      { name: "Mikrotik", level: 56 },
      { name: "Linux", level: 55 },
      { name: "Server Management", level: 54 },
    ],
  },
];

const colorMap: Record<string, { bar: string; glow: string; text: string }> = {
  "neon-cyan": { bar: "bg-primary", glow: "shadow-[0_0_10px_hsl(var(--neon-cyan)/0.5)]", text: "text-primary" },
  "neon-magenta": { bar: "bg-secondary", glow: "shadow-[0_0_10px_hsl(var(--neon-magenta)/0.5)]", text: "text-secondary" },
  "neon-violet": { bar: "bg-accent", glow: "shadow-[0_0_10px_hsl(var(--neon-violet)/0.5)]", text: "text-accent" },
};

const SkillsSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl font-mono font-bold mb-2">
            <span className="text-primary">//</span> НАВЫКИ
          </h2>
          <div className="h-0.5 w-20 bg-primary mb-12 rounded-full" style={{ boxShadow: "0 0 10px hsl(var(--neon-cyan) / 0.6)" }} />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => {
            const c = colorMap[group.color];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * gi }}
                className="glass-card rounded-xl p-6"
              >
                <h3 className={`font-mono font-bold text-lg mb-6 ${c.text}`}>{group.title}</h3>
                <div className="space-y-4">
                  {group.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex justify-between font-mono text-sm mb-1">
                        <span className="text-foreground/80">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={visible ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 1, delay: 0.3 + si * 0.1 }}
                          className={`h-full rounded-full ${c.bar} ${c.glow}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
