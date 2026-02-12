import { motion } from "framer-motion";
import { useScrollReveal } from "./useScrollReveal";
import { Terminal } from "lucide-react";

const AboutSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl font-mono font-bold mb-2 glitch-text" data-text="// ОБО МНЕ">
            <span className="text-primary">//</span> ОБО МНЕ
          </h2>
          <div className="h-0.5 w-20 bg-primary mb-10 rounded-full" style={{ boxShadow: "0 0 10px hsl(var(--neon-cyan) / 0.6)" }} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card rounded-xl p-6 sm:p-8"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Photo Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={visible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex justify-center md:justify-center"
            >
              <div className="w-64 h-80 sm:w-80 sm:h-96 relative overflow-hidden md:mr-4">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-500 to-accent rounded-2xl blur-2xl opacity-40"></div>
                <div className="absolute -inset-1 bg-gradient-to-br from-primary to-accent rounded-2xl opacity-30 blur-lg animate-pulse"></div>
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fb5f2be36aaeb4e01b06ae888e3f3fb77%2Fd2eac26ea0984e0c825341a8ddd57de6?format=webp&width=800&height=1200"
                  alt="Фируз"
                  className="relative w-full h-full rounded-2xl object-cover border border-primary/30 shadow-2xl"
                />
              </div>
            </motion.div>

            {/* Text Column */}
            <div>
              <div className="flex items-center gap-2 mb-4 font-mono text-sm text-muted-foreground">
                <Terminal size={16} className="text-primary" />
                <span>developer@portfolio:~$</span>
                <span className="text-primary">cat about.md</span>
              </div>

              <div className="space-y-4 text-foreground/90 leading-relaxed">
                <p>
                  Привет! Я <span className="text-primary font-semibold">Фируз</span> — fullstack-разработчик с увлечением к созданию
                  современных веб-приложений. Специализируюсь на создании масштабируемых решений от идеи до продакшена.
                </p>
                <p>
                  На фронтенде работаю с <span className="text-secondary">React</span> и <span className="text-secondary">TypeScript</span>, используя <span className="text-secondary">Tailwind CSS</span> для красивого дизайна.
                  На бэкенде создаю надежные API на <span className="text-secondary">Node.js</span> с <span className="text-secondary">Express.js</span> и REST архитектурой.
                </p>
                <p>
                  Мой подход — чистый код, внимание к деталям и постоянное обучение. Каждый проект — это возможность применить лучшие практики и создать что-то действительно полезное.
                </p>
              </div>

              <div className="mt-6 font-mono text-sm text-muted-foreground">
                <span className="text-primary">$</span> <span className="inline-block w-2 h-4 bg-primary/60 animate-pulse" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
