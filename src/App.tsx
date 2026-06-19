import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Database,
  Brain,
  Bot,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react'
import heroImg from '@/assets/hero-neural.jpg'
import avatarImg from '@/assets/avatar.jpg'

const skills = [
  {
    icon: Code2,
    title: 'Full-Stack Web',
    stack: 'React · TypeScript · Tailwind',
    body: 'Pixel-perfect, performant interfaces wired to robust APIs. From design system to deploy.',
  },
  {
    icon: Database,
    title: 'Python / Django Or FastAPI Backend',
    stack: 'Django · DRF · PostgreSQL',
    body: 'Clean RESTFULL APIs, authentication, background jobs, and scalable data models.',
  },
  {
    icon: Brain,
    title: 'AI / ML Engineering',
    stack: 'TensorFlow · Keras · NumPy',
    body: 'Train, fine-tune, and ship deep learning models — vision, NLP, and tabular pipelines.',
  },
  {
    icon: Bot,
    title: 'Agentic AI Systems',
    stack: 'LangChain · Tools · RAG',
    body: 'Autonomous agents that plan, call tools, and reason over knowledge to get real work done.',
  },
]

const projects = [
  {
    title: 'NeuroDesk',
    tag: 'Agentic AI · SaaS',
    body: 'A multi-agent workspace where research, coding, and writing agents collaborate on long-horizon tasks.',
  },
  {
    title: 'VisionGrade',
    tag: 'Computer Vision · Django',
    body: 'TensorFlow CNN that grades handwritten student work, served via a Django REST backend and React dashboard.',
  },
  {
    title: 'AskMyDocs',
    tag: 'RAG · Full-Stack',
    body: 'Retrieval-augmented chatbot over private document corpora — pgvector, embeddings, and streaming responses.',
  },
]

const stack = [
  'React',
  'TypeScript',
  'Next.js',
  'TailwindCSS',
  'Python',
  'Django',
  'DRF',
  'FastAPI',
  'PostgreSQL',
  'TensorFlow',
  'Keras',
  'PyTorch',
  'scikit-learn',
  'LangChain',
  'LangGraph',
  'OpenAI',
  'Docker',
  'AWS',
]

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-6 mt-4">
        <div className="glass rounded-full px-5 py-3 flex items-center justify-between">
          <a
            href="#top"
            className="font-display font-bold tracking-tight text-foreground"
          >
            ye<span className="text-gradient">.</span>
          </a>
          <nav className="hidden md:flex gap-7 text-sm text-muted-foreground">
            <a href="#skills" className="hover:text-foreground transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-foreground transition">
              Work
            </a>
            <a href="#about" className="hover:text-foreground transition">
              About
            </a>
            <a href="#contact" className="hover:text-foreground transition">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="text-sm font-medium px-4 py-1.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition"
          >
            Hire me
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-28 overflow-hidden">
      <img
        src={heroImg}
        alt=""
        width={1536}
        height={1152}
        className="pointer-events-none absolute -top-32 right-[-10%] w-[70%] max-w-[900px] opacity-50 mix-blend-screen blur-sm"
        style={{ animation: 'float 12s ease-in-out infinite' }}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-mono text-muted-foreground mb-8">
            <span
              className="size-1.5 rounded-full bg-accent"
              style={{ animation: 'pulse-glow 2s infinite' }}
            />
            available for new projects
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
            Yenesew Enyew
            <br />
            <span className="text-gradient">builds intelligent</span>
            <br />
            web systems.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
            Full-stack engineer working at the intersection of{' '}
            <span className="text-foreground">React</span>,{' '}
            <span className="text-foreground">Django</span>, and{' '}
            <span className="text-foreground">applied AI</span> — from
            TensorFlow models to autonomous agentic systems.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground glow hover:translate-y-[-1px] transition"
            >
              See selected work
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium hover:bg-white/5 transition"
            >
              Get in touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Marquee() {
  return (
    <div className="border-y border-border py-6 overflow-hidden">
      <div className="flex gap-10 whitespace-nowrap font-mono text-sm text-muted-foreground marquee-scroll">
        {[...stack, ...stack].map((s, i) => (
          <span key={i} className="flex items-center gap-10">
            {s}
            <span className="text-accent opacity-50">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
      <span className="h-px w-8 bg-primary" />
      {children}
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className="py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel>What I do</SectionLabel>
        <h2 className="font-display text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
          Four disciplines. <span className="text-gradient">One workflow.</span>
        </h2>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-5">
          {skills.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-2xl glass p-8 hover:border-primary/40 transition"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none"
                style={{ background: 'var(--gradient-radial)' }}
              />
              <div className="relative">
                <div className="inline-flex items-center justify-center size-12 rounded-xl bg-primary/15 text-accent mb-6">
                  <s.icon className="size-6" />
                </div>
                <h3 className="text-2xl font-semibold">{s.title}</h3>
                <p className="mt-1 font-mono text-xs text-accent">{s.stack}</p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {s.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel>Selected work</SectionLabel>
        <h2 className="font-display text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
          Shipped, not just{' '}
          <span className="text-gradient">shipped slides.</span>
        </h2>
        <div className="mt-16 space-y-4">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group block rounded-2xl glass p-8 md:p-10 hover:border-primary/40 transition"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">
                    {p.tag}
                  </p>
                  <h3 className="mt-3 font-display text-3xl md:text-4xl font-semibold">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {p.body}
                  </p>
                </div>
                <ArrowUpRight className="size-7 shrink-0 text-muted-foreground group-hover:text-accent group-hover:rotate-45 transition" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-32">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2">
          <div className="relative rounded-3xl overflow-hidden glow">
            <img
              src={avatarImg}
              alt="Portrait of Yenesew Enyew"
              width={768}
              height={768}
              loading="lazy"
              className="w-full h-auto"
            />
            <div
              className="absolute inset-0 mix-blend-overlay"
              style={{ background: 'var(--gradient-primary)', opacity: 0.25 }}
            />
          </div>
        </div>
        <div className="md:col-span-3">
          <SectionLabel>About</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            I turn ideas into{' '}
            <span className="text-gradient">working systems</span>.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            I'm Yenesew — a developer who likes the full loop: design the
            interface, model the data, train the model, deploy the agent. I'm
            happiest when there's a real user on the other end and a meaningful
            problem in front of me.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Lately I've been building agentic AI systems that don't just answer
            — they act.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6">
            {[
              { k: '20+', v: 'Projects shipped' },
              { k: '4+', v: 'Years coding' },
              { k: '∞', v: 'Cups of coffee' },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-3xl md:text-4xl font-bold text-gradient">
                  {s.k}
                </div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="relative rounded-3xl glass p-10 md:p-16 overflow-hidden text-center">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'var(--gradient-radial)' }}
          />
          <div className="relative">
            <Sparkles className="mx-auto size-8 text-accent mb-6" />
            <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
              Let's build something{' '}
              <span className="text-gradient">unreasonably good</span>.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
              Have a web app, an ML model, or an agent you want shipped? I'd
              love to hear about it.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:hello@yenesew.dev"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground glow hover:translate-y-[-1px] transition"
              >
                <Mail className="size-4" />
                yenesewenyew47@gmail.com
              </a>
              <a
                href="https://github.com/yene1216"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium hover:bg-white/5 transition"
              >
                <Github className="size-4" /> GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium hover:bg-white/5 transition"
              >
                <Linkedin className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p className="font-mono">
          © {new Date().getFullYear()} Yenesew Enyew. All rights reserved.
        </p>
        <p className="font-mono">crafted with care · indigo + violet</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Marquee />
      <Skills />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}
