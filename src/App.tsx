import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  ExternalLink, 
  Terminal, 
  Cpu, 
  Code, 
  Globe,
  Award,
  BookOpen,
  ChevronRight,
  Palette,
  Check,
  Twitter,
  Instagram,
  Code2
} from "lucide-react";
import { DATA } from "./constants";

const PROFILE_IMAGE_PATHS = ["/profile.jpg", "/profile.jpeg", "/profile.png", "/profile.webp"];
const PROFILE_IMAGE_FALLBACK = "https://picsum.photos/seed/sparsh/600/600";

const THEMES = [
  { id: 'green', color: '#00ff41', label: 'Matrix' },
  { id: 'blue', color: '#00d4ff', label: 'Cyber' },
  { id: 'amber', color: '#ffb000', label: 'Amber' },
  { id: 'rose', color: '#ff007f', label: 'Rose' },
];

const ThemeSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('green');

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'green';
    setCurrentTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const changeTheme = (themeId: string) => {
    setCurrentTheme(themeId);
    document.documentElement.setAttribute('data-theme', themeId);
    localStorage.setItem('portfolio-theme', themeId);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-tech-accent/10 rounded-full transition-colors flex items-center gap-2 relative group"
        title="Change Theme"
      >
        <motion.div
          whileHover={{ rotate: 180, scale: 1.2 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Palette className="w-4 h-4 text-tech-accent" />
        </motion.div>
        <div className="absolute inset-0 bg-tech-accent/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)}
            ></div>
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-48 bg-tech-bg border border-tech-border rounded-lg shadow-2xl z-50 p-2"
            >
              <div className="text-[10px] font-mono text-tech-text/40 px-3 py-2 uppercase tracking-widest border-b border-tech-border mb-2">
                Select_Accent_Color
              </div>
              <div className="space-y-1">
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => changeTheme(theme.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded text-xs font-mono transition-colors ${
                      currentTheme === theme.id ? 'bg-tech-accent/10 text-tech-accent' : 'hover:bg-white/5 text-tech-text/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: theme.color }}
                      ></div>
                      <span>{theme.label}</span>
                    </div>
                    {currentTheme === theme.id && <Check className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const BootSequence = ({ onComplete }: { onComplete: () => void }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const messages = [
    "INITIALIZING_KERNEL_V2.0.4...",
    "LOADING_CORE_MODULES...",
    "ESTABLISHING_SECURE_CONNECTION...",
    "MOUNTING_FILE_SYSTEMS...",
    "CHECKING_SYSTEM_INTEGRITY...",
    "OPTIMIZING_NEURAL_NETWORKS...",
    "SPARSH_SHUKLA.SYS_READY",
    "ACCESS_GRANTED"
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < messages.length) {
        setLogs(prev => [...prev, `> ${messages[i]}`]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 1000);
      }
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-tech-bg flex items-center justify-center font-mono p-6">
      <div className="max-w-md w-full">
        <div className="mb-8 flex items-center gap-2">
          <Terminal className="w-6 h-6 text-tech-accent animate-pulse" />
          <span className="text-tech-accent font-bold tracking-tighter">BOOT_SEQUENCE</span>
        </div>
        <div className="space-y-2 mb-8">
          {logs.map((log, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={i === logs.length - 1 ? "text-tech-accent" : "text-tech-text/40"}
            >
              {log}
            </motion.div>
          ))}
          <div className="terminal-cursor text-tech-accent"></div>
        </div>
        <div className="h-1 bg-tech-border rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "linear" }}
            className="h-full bg-tech-accent"
          ></motion.div>
        </div>
      </div>
    </div>
  );
};

const InteractiveTerminal = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ type: 'in' | 'out', msg: string }[]>([
    { type: 'out', msg: "Welcome to SPARSH_SHUKLA.SYS (v2.0.4)" },
    { type: 'out', msg: "Type 'help' to see available commands." }
  ]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.toLowerCase().trim();
    const newHistory = [...history, { type: 'in' as const, msg: input }];

    switch (cmd) {
      case 'help':
        newHistory.push({ type: 'out', msg: "Available commands: about, skills, contact, clear, status" });
        break;
      case 'about':
        newHistory.push({ type: 'out', msg: DATA.summary });
        break;
      case 'skills':
        newHistory.push({ type: 'out', msg: DATA.skills.join(", ") });
        break;
      case 'contact':
        newHistory.push({ type: 'out', msg: `Email: ${DATA.email}` });
        newHistory.push({ type: 'out', msg: `LinkedIn: ${DATA.linkedin}` });
        if (DATA.github) newHistory.push({ type: 'out', msg: `GitHub: ${DATA.github}` });
        if (DATA.twitter) newHistory.push({ type: 'out', msg: `Twitter: ${DATA.twitter}` });
        if (DATA.leetcode) newHistory.push({ type: 'out', msg: `LeetCode: ${DATA.leetcode}` });
        if (DATA.instagram) newHistory.push({ type: 'out', msg: `Instagram: ${DATA.instagram}` });
        break;
      case 'status':
        newHistory.push({ type: 'out', msg: "System: Operational | Uptime: 2026-03-27 | Location: Delhi, India" });
        break;
      case 'clear':
        setHistory([]);
        setInput("");
        return;
      default:
        newHistory.push({ type: 'out', msg: `Command not found: ${cmd}. Type 'help' for assistance.` });
    }

    setHistory(newHistory);
    setInput("");
  };

  return (
    <div className="tech-card rounded-lg overflow-hidden border-tech-accent/20">
      <div className="bg-tech-accent/10 px-4 py-2 border-b border-tech-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
          <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
          <span className="text-[10px] font-mono text-tech-text/40 ml-2 uppercase tracking-widest">System_Terminal</span>
        </div>
        <span className="text-[10px] font-mono text-tech-accent/60">ROOT@SPARSH_SHUKLA</span>
      </div>
      <div className="p-4 h-64 overflow-y-auto font-mono text-xs space-y-2 scrollbar-hide">
        {history.map((h, i) => (
          <div key={i} className={h.type === 'in' ? "text-tech-text" : "text-tech-accent/80"}>
            {h.type === 'in' ? <span className="text-tech-accent mr-2">$</span> : null}
            {h.msg}
          </div>
        ))}
        <form onSubmit={handleCommand} className="flex items-center">
          <span className="text-tech-accent mr-2">$</span>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-transparent border-none outline-none flex-1 text-tech-text"
            autoFocus
          />
        </form>
      </div>
    </div>
  );
};

const Section = ({ title, icon: Icon, children, id }: { title: string, icon: any, children: React.ReactNode, id?: string }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="py-12 border-b border-tech-border relative"
  >
    <div className="flex items-center gap-3 mb-8">
      <div className="p-2 bg-tech-accent/10 border border-tech-accent/20 rounded">
        <Icon className="w-5 h-5 text-tech-accent" />
      </div>
      <h2 className="text-xl font-bold text-tech-accent tracking-widest">{title}</h2>
      <div className="flex-1 h-[1px] bg-tech-border ml-4"></div>
    </div>
    {children}
  </motion.section>
);

export default function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [profileImageIndex, setProfileImageIndex] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const heroItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    },
  };

  if (isBooting) {
    return <BootSequence onComplete={() => setIsBooting(false)} />;
  }

  return (
    <div className="min-h-screen bg-tech-bg selection:bg-tech-accent selection:text-black font-sans overflow-x-hidden">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-tech-accent z-[60] origin-left"
        style={{ scaleX }}
      />
      <div className="scanline"></div>
      
      {/* Grid Background Overlay */}
      <div className="fixed inset-0 grid-background opacity-20 pointer-events-none"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-tech-bg/80 backdrop-blur-md border-b border-tech-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <Terminal className="w-5 h-5 text-tech-accent group-hover:animate-pulse" />
            <span className="font-mono font-bold text-tech-accent tracking-tighter group-hover:drop-shadow-[0_0_8px_rgba(0,255,65,0.5)] transition-all">SPARSH_SHUKLA.SYS</span>
          </motion.div>
          <div className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest">
            {[
              { label: 'About', href: '#about' },
              { label: 'Experience', href: '#experience' },
              { label: 'Skills', href: '#skills' },
              { label: 'Education', href: '#education' }
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ scale: 1.1, y: -1 }}
                className="hover:text-tech-accent transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-tech-accent transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              </motion.a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <ThemeSwitcher />
            <motion.a 
              href={DATA.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              whileHover={{ scale: 1.2, rotate: 10 }}
              className="p-2 hover:bg-tech-accent/10 rounded-full transition-colors text-tech-text/60 hover:text-tech-accent"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </motion.a>
            {DATA.github && (
              <motion.a 
                href={DATA.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                whileHover={{ scale: 1.2, rotate: -10 }}
                className="p-2 hover:bg-tech-accent/10 rounded-full transition-colors text-tech-text/60 hover:text-tech-accent"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </motion.a>
            )}
            {DATA.twitter && (
              <motion.a 
                href={DATA.twitter} 
                target="_blank" 
                rel="noopener noreferrer" 
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="p-2 hover:bg-tech-accent/10 rounded-full transition-colors text-tech-text/60 hover:text-tech-accent"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </motion.a>
            )}
            <motion.a 
              href={`mailto:${DATA.email}`} 
              whileHover={{ scale: 1.2, rotate: -10 }}
              className="p-2 hover:bg-tech-accent/10 rounded-full transition-colors text-tech-text/60 hover:text-tech-accent"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24 relative z-10">
        
        {/* Hero Section */}
        <section id="about" className="mb-24">
          <div className="grid md:grid-cols-[1fr_300px] gap-12 items-start">
            <motion.div
              variants={heroContainerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={heroItemVariants} className="inline-block px-3 py-1 bg-tech-accent/10 border border-tech-accent/20 rounded text-[10px] font-mono text-tech-accent uppercase tracking-[0.2em] mb-6">
                Status: Active // Level 2029
              </motion.div>
              <motion.h1 variants={heroItemVariants} className="text-5xl md:text-7xl font-bold mb-6 leading-none glitch-hover">
                {DATA.name.split(' ')[0]}<br />
                <span className="text-tech-accent">{DATA.name.split(' ')[1]}</span>
              </motion.h1>
              <motion.p variants={heroItemVariants} className="text-xl text-tech-text/60 font-mono mb-8 max-w-2xl">
                {DATA.title}
              </motion.p>
              <motion.div variants={heroItemVariants} className="flex flex-wrap gap-4 mb-12">
                <div className="flex items-center gap-2 text-sm text-tech-text/40 font-mono">
                  <MapPin className="w-4 h-4" />
                  {DATA.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-tech-text/40 font-mono">
                  <Globe className="w-4 h-4" />
                  UTC+5:30
                </div>
              </motion.div>
              <motion.div variants={heroItemVariants} className="p-6 tech-card rounded-lg relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-tech-accent"></div>
                <p className="text-lg leading-relaxed text-tech-text/80 italic">
                  "{DATA.summary}"
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative hidden md:block"
            >
              <div className="aspect-square tech-card rounded-2xl overflow-hidden relative group">
                <img 
                  src={PROFILE_IMAGE_PATHS[profileImageIndex] || PROFILE_IMAGE_FALLBACK}
                  alt="Sparsh Shukla" 
                  className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-500"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (profileImageIndex < PROFILE_IMAGE_PATHS.length - 1) {
                      setProfileImageIndex((prev) => prev + 1);
                      return;
                    }

                    e.currentTarget.onerror = null;
                    e.currentTarget.src = PROFILE_IMAGE_FALLBACK;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-tech-bg via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-tech-bg/80 backdrop-blur-md border border-tech-border rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-tech-accent">CORE_PROCESSOR</span>
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-tech-accent rounded-full animate-pulse"></div>
                      <div className="w-1 h-1 bg-tech-accent rounded-full animate-pulse delay-75"></div>
                      <div className="w-1 h-1 bg-tech-accent rounded-full animate-pulse delay-150"></div>
                    </div>
                  </div>
                  <div className="h-1 bg-tech-border rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "85%" }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-tech-accent"
                    ></motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Interactive Terminal Section */}
        <section className="mb-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-tech-accent/10 border border-tech-accent/20 rounded">
              <Terminal className="w-5 h-5 text-tech-accent" />
            </div>
            <h2 className="text-xl font-bold text-tech-accent tracking-widest uppercase">System_Shell</h2>
            <div className="flex-1 h-[1px] bg-tech-border ml-4"></div>
          </div>
          <InteractiveTerminal />
        </section>

        {/* Experience Section */}
        <Section title="Work_Experience" icon={Cpu} id="experience">
          <div className="grid md:grid-cols-2 gap-6">
            {DATA.experience.map((exp, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="tech-card p-6 rounded-lg group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-[10px] font-mono text-tech-accent/60 uppercase tracking-widest">EXP_LOG_0{index + 1}</div>
                  <span className="text-[10px] font-mono text-tech-text/40">{exp.period}</span>
                </div>
                <h3 className="text-xl font-bold mb-1 group-hover:text-tech-accent transition-colors">{exp.role}</h3>
                <div className="text-tech-accent/80 font-mono text-xs mb-4">{exp.company}</div>
                <p className="text-tech-text/60 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Skills Section */}
        <Section title="Skill_Matrix" icon={Code} id="skills">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {DATA.skills.map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="p-4 border border-tech-border bg-white/5 rounded hover:border-tech-accent/50 transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-tech-text/40">0{index + 1}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-tech-border group-hover:bg-tech-accent"></div>
                </div>
                <div className="font-mono text-sm uppercase tracking-tight">{skill}</div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Education & Certs */}
        <div className="grid md:grid-cols-2 gap-12">
          <Section title="Education" icon={BookOpen} id="education">
            <div className="space-y-8">
              {DATA.education.map((edu, index) => (
                <div key={index} className="relative pl-6 border-l border-tech-border">
                  <h3 className="text-lg font-bold mb-1">{edu.institution}</h3>
                  <div className="text-sm text-tech-accent/80 font-mono mb-2">{edu.degree}</div>
                  <div className="text-xs text-tech-text/40 font-mono">{edu.period}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Certifications" icon={Award}>
            <div className="space-y-4">
              {DATA.certifications.map((cert, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <ChevronRight className="w-4 h-4 text-tech-accent mt-1 shrink-0 group-hover:translate-x-1 transition-transform" />
                  <span className="text-sm text-tech-text/80 font-mono">{cert.name}</span>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Contact CTA */}
        <section className="mt-24 py-12 border-t border-tech-border text-center">
          <h2 className="text-3xl font-bold mb-8 terminal-cursor">Let's_Connect</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a 
              href={`mailto:${DATA.email}`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 bg-tech-accent text-black font-bold rounded hover:opacity-90 transition-all shadow-[0_0_20px_rgba(0,255,65,0.2)] hover:shadow-[0_0_30px_rgba(0,255,65,0.4)]"
            >
              <Mail className="w-5 h-5" />
              EMAIL
            </motion.a>
            <motion.a 
              href={DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 border border-tech-accent text-tech-accent font-bold rounded hover:bg-tech-accent/10 transition-all"
            >
              <Linkedin className="w-5 h-5" />
              LINKEDIN
            </motion.a>
            {DATA.github && (
              <motion.a 
                href={DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 border border-tech-accent text-tech-accent font-bold rounded hover:bg-tech-accent/10 transition-all"
              >
                <Github className="w-5 h-5" />
                GITHUB
              </motion.a>
            )}
            {DATA.twitter && (
              <motion.a 
                href={DATA.twitter}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 border border-tech-accent text-tech-accent font-bold rounded hover:bg-tech-accent/10 transition-all"
              >
                <Twitter className="w-5 h-5" />
                TWITTER
              </motion.a>
            )}
            {DATA.leetcode && (
              <motion.a 
                href={DATA.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 border border-tech-accent text-tech-accent font-bold rounded hover:bg-tech-accent/10 transition-all"
              >
                <Code2 className="w-5 h-5" />
                LEETCODE
              </motion.a>
            )}
            {DATA.instagram && (
              <motion.a 
                href={DATA.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 border border-tech-accent text-tech-accent font-bold rounded hover:bg-tech-accent/10 transition-all"
              >
                <Instagram className="w-5 h-5" />
                INSTAGRAM
              </motion.a>
            )}
          </div>
        </section>

      </main>

      <footer className="py-12 border-t border-tech-border bg-tech-bg relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-mono text-[10px] text-tech-text/40 tracking-widest uppercase">
            © 2026 SPARSH SHUKLA // ALL RIGHTS RESERVED
          </div>
          <div className="flex items-center gap-6 font-mono text-[10px] text-tech-text/40 tracking-widest uppercase">
            <span>Built with React & Tailwind</span>
            <span className="hidden md:inline">|</span>
            <span>Version 2.0.4-stable</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
