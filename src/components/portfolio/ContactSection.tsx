import { motion } from "framer-motion";
import { useScrollReveal } from "./useScrollReveal";
import { Send, Github, Mail, MapPin, Phone, Download } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const { ref, visible } = useScrollReveal();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl font-mono font-bold mb-2 glitch-text" data-text="// КОНТАКТЫ">
            <span className="text-primary">//</span> КОНТАКТЫ
          </h2>
          <div className="h-0.5 w-20 bg-primary mb-12 rounded-full" style={{ boxShadow: "0 0 10px hsl(var(--neon-cyan) / 0.6)" }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="font-mono text-sm text-muted-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">$</span> contact --send-message
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-mono text-xs text-muted-foreground block mb-1">name:</label>
                <input
                  type="text"
                  required
                  className="w-full bg-muted/50 border border-border rounded-lg px-4 py-2.5 font-mono text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
                  placeholder="Ваше имя"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-muted-foreground block mb-1">email:</label>
                <input
                  type="email"
                  required
                  className="w-full bg-muted/50 border border-border rounded-lg px-4 py-2.5 font-mono text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-muted-foreground block mb-1">message:</label>
                <textarea
                  required
                  rows={4}
                  className="w-full bg-muted/50 border border-border rounded-lg px-4 py-2.5 font-mono text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all resize-none"
                  placeholder="Ваше сообщение..."
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground font-mono font-semibold rounded-lg flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-transform animate-glow-pulse"
              >
                <Send size={16} />
                {sent ? "Отправлено! ✓" : "Отправить"}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-6 justify-center"
          >
            <a href="mailto:usupovfiruz56@gmail.com" className="glass-card rounded-xl p-5 flex items-center gap-4 group hover:border-primary/40 transition-all cursor-pointer">
              <Mail className="text-primary group-hover:drop-shadow-[0_0_8px_hsl(var(--neon-cyan)/0.8)] transition-all" size={24} />
              <div>
                <p className="font-mono text-xs text-muted-foreground">email</p>
                <p className="font-mono text-sm">usupovfiruz56@gmail.com</p>
              </div>
            </a>
            <div className="glass-card rounded-xl p-5 flex items-center gap-4 group hover:border-primary/40 transition-all">
              <MapPin className="text-secondary group-hover:drop-shadow-[0_0_8px_hsl(var(--neon-magenta)/0.8)] transition-all" size={24} />
              <div>
                <p className="font-mono text-xs text-muted-foreground">location</p>
                <p className="font-mono text-sm">Таджикистан, Худжанд</p>
              </div>
            </div>
            <a href="tel:+992984309000" className="glass-card rounded-xl p-5 flex items-center gap-4 group hover:border-primary/40 transition-all cursor-pointer">
              <Phone className="text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--neon-violet)/0.8)] transition-all" size={24} />
              <div>
                <p className="font-mono text-xs text-muted-foreground">phone</p>
                <p className="font-mono text-sm">+992 98 430 9000</p>
              </div>
            </a>
            <div className="flex gap-4 mt-4">
              <a
                href="/resume.pdf"
                download="Firuz_Yusufov_Resume.pdf"
                className="glass-card rounded-xl p-4 flex-1 flex flex-col items-center gap-2 group hover:border-primary/40 transition-all"
              >
                <Download className="text-muted-foreground group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--neon-violet)/0.8)] transition-all" size={24} />
                <span className="font-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors">Резюме</span>
              </a>
              <a
                href="https://github.com/firizpa-cyber"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-xl p-4 flex-1 flex flex-col items-center gap-2 group hover:border-primary/40 transition-all"
              >
                <Github className="text-muted-foreground group-hover:text-primary group-hover:drop-shadow-[0_0_8px_hsl(var(--neon-cyan)/0.8)] transition-all" size={24} />
                <span className="font-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors">GitHub</span>
              </a>
              <a
                href="https://t.me/firuz1313"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-xl p-4 flex-1 flex flex-col items-center gap-2 group hover:border-primary/40 transition-all"
              >
                <svg className="text-muted-foreground group-hover:text-secondary group-hover:drop-shadow-[0_0_8px_hsl(var(--neon-magenta)/0.8)] transition-all" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><path d="M9 10h.01M15 10h.01"></path></svg>
                <span className="font-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors">Telegram</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-4xl mx-auto mt-20 pt-8 border-t border-border text-center">
        <p className="font-mono text-xs text-muted-foreground">
          © 2025 <span className="text-primary">DevFolio Firuz</span> — Создано с ❤️ и кодом
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
