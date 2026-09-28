import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, BriefcaseBusiness, CheckCircle2, Code2, Github,
  Globe2, Layers3, Linkedin, Mail, Menu, X, Download, Terminal,
  Sparkles, Workflow, ShieldCheck, Gauge, ExternalLink
} from "lucide-react";

const skills = [
  ["React", "UI architecture & reusable components"],
  ["Angular", "Enterprise applications & workflows"],
  ["TypeScript", "Type-safe application development"],
  ["JavaScript", "Modern ES6+ frontend engineering"],
  ["Redux Toolkit", "Predictable state management"],
  ["Node.js", "API integrations & backend fundamentals"],
  ["GraphQL", "Data-driven frontend integrations"],
  ["Jest / RTL", "Unit & component testing"],
  ["HTML / CSS / SCSS", "Responsive, accessible UI"],
  ["Git / Jira", "Collaborative engineering workflow"]
];

const caseStudies = [
  {
    number: "01",
    title: "Enterprise Workforce Platform",
    type: "Frontend Engineering",
    summary:
      "Designed and enhanced complex enterprise workflows across candidate, assignment, vendor and timesheet experiences.",
    stack: ["Angular", "TypeScript", "REST APIs", "SCSS"],
    points: [
      "Built reusable UI patterns for data-heavy enterprise screens.",
      "Worked with dependent fields, validations, configuration-driven behaviour and API-driven forms.",
      "Improved maintainability by separating UI state, business rules and service calls."
    ]
  },
  {
    number: "02",
    title: "Timesheet Workflow Engine",
    type: "Complex Forms & Data",
    summary:
      "Implemented filtering, validation and configuration-driven timesheet experiences where multiple business rules interact.",
    stack: ["Angular", "TypeScript", "RxJS", "REST APIs"],
    points: [
      "Handled advanced filters, pagination and search flows.",
      "Investigated API call paths and UI event behaviour using browser tooling.",
      "Worked through dependent field updates and edge cases without breaking existing workflows."
    ]
  },
  {
    number: "03",
    title: "Document Viewer Experience",
    type: "Browser-based Document UX",
    summary:
      "Created a browser-friendly document viewing approach for DOC/DOCX content without relying on the blocked viewer integration.",
    stack: ["Angular", "Mammoth.js", "TypeScript", "DOM Sanitization"],
    points: [
      "Converted document content into browser-renderable HTML.",
      "Applied Angular sanitization patterns before rendering dynamic content.",
      "Kept the experience integrated with the existing candidate workflow."
    ]
  },
  {
    number: "04",
    title: "React Modernization",
    type: "UI Modernization",
    summary:
      "Worked on modernizing frontend applications with React 18, TypeScript, Redux Toolkit and stronger code-quality practices.",
    stack: ["React", "React 18", "TypeScript", "Redux Toolkit", "Jest"],
    points: [
      "Refactored UI logic toward reusable components and predictable state.",
      "Addressed ESLint/Sonar findings including complex conditions and effect dependencies.",
      "Worked with testing and coverage workflows as part of delivery quality."
    ]
  }
];

const principles = [
  { icon: Gauge, title: "Performance", text: "I look at rendering, API calls, state updates and unnecessary work—not only visual output." },
  { icon: Layers3, title: "Scalability", text: "Reusable components and clear boundaries make large enterprise screens easier to extend." },
  { icon: ShieldCheck, title: "Quality", text: "Validation, testing, linting and maintainable code are part of the feature, not an afterthought." },
  { icon: Workflow, title: "Problem Solving", text: "I trace issues from UI events through services and APIs before changing implementation." }
];

function App() {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <div className="site-shell">
      <div className="noise" />
      <header className="nav-wrap">
        <nav className="nav container">
          <button className="brand" onClick={() => go("home")} aria-label="Go home">
            <span className="brand-mark">VK</span>
            <span>Amara VamsiKrishna</span>
          </button>

          <div className={`nav-links ${open ? "show" : ""}`}>
            {["about", "work", "skills", "contact"].map((item) => (
              <button key={item} onClick={() => go(item)}>
                {item}
              </button>
            ))}
            <a href="https://github.com/VAMSIK16" target="_blank" rel="noreferrer">
              GitHub <ExternalLink size={14} />
            </a>
          </div>

          <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      <main>
        <section id="home" className="hero container">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="eyebrow"><span className="pulse" /> SENIOR SOFTWARE ENGINEER · 6+ YEARS</div>
            <h1>Building interfaces that make <em>complex</em> products feel simple.</h1>
            <p className="hero-text">
              I’m Vamsi Krishna, a frontend engineer focused on React, Angular and TypeScript.
              I build enterprise-grade interfaces, solve difficult UI workflows and turn product
              requirements into maintainable experiences.
            </p>
            <div className="hero-actions">
              <button className="primary" onClick={() => go("work")}>Explore my work <ArrowUpRight size={18} /></button>
              <a className="secondary" href="/Vamsi_Amara_Resume.pdf" download>
                <Download size={17} /> Resume
              </a>
            </div>
            <div className="social-row">
              <a href="https://github.com/VAMSIK16" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href="https://www.linkedin.com/in/vamsikrishna-amara-134417258/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
              <a href="mailto:vamsiamara1@gmail.com"><Mail size={18} /> Email</a>
            </div>
          </motion.div>

          <motion.div
            className="hero-console"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="console-top"><span /><span /><span /><small>vamsi/frontend.ts</small></div>
            <pre><code><span className="muted">const</span> engineer = {"{"}
              name: <span className="string">"Vamsi Krishna"</span>,
              experience: <span className="number">6</span>,
              focus: [
              <span className="string">"React"</span>,
              <span className="string">"Angular"</span>,
              <span className="string">"TypeScript"</span>
              ],
              mindset: <span className="string">"build · learn · improve"</span>
              {"}"};

              <span className="muted">export default</span> engineer;</code></pre>
            <div className="console-status"><span><CheckCircle2 size={15} /> available for new opportunities</span><span>● production mindset</span></div>
          </motion.div>
        </section>

        <section className="signal-strip">
          <div className="container signal-grid">
            <div><strong>6+</strong><span>Years frontend experience</span></div>
            <div><strong>React</strong><span>Modern UI development</span></div>
            <div><strong>Angular</strong><span>Enterprise application work</span></div>
            <div><strong>TypeScript</strong><span>Type-safe engineering</span></div>
          </div>
        </section>

        <section id="about" className="section container">
          <div className="section-label">01 — ABOUT</div>
          <div className="about-grid">
            <div>
              <h2>Engineering with a product mindset.</h2>
            </div>
            <div className="about-copy">
              <p>
                Over the last 6+ years, I’ve worked on frontend applications where the hard part
                is rarely just writing JSX or HTML. The real challenge is understanding business
                rules, dependent data, API behaviour, state, validation and the user experience as
                one system.
              </p>
              <p>
                My core stack spans React, Angular, JavaScript, TypeScript, Redux, Node.js,
                GraphQL, HTML, CSS/SCSS and automated testing. I enjoy taking an unclear problem,
                tracing it through the application and delivering a clean, practical solution.
              </p>
              <div className="mini-tags">
                <span>UI Architecture</span><span>API Integration</span><span>Debugging</span>
                <span>Responsive Design</span><span>Testing</span><span>Code Quality</span>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section container">
          <div className="section-label">02 — SELECTED WORK</div>
          <div className="section-heading">
            <h2>Case studies, not just screenshots.</h2>
            <p>Examples of the engineering problems I’ve worked on. Proprietary client names and code are intentionally omitted.</p>
          </div>

          <div className="case-grid">
            {caseStudies.map((project) => (
              <motion.article
                className="case-card"
                key={project.number}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="case-top"><span>{project.number}</span><span>{project.type}</span></div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul>{project.points.map((p) => <li key={p}><CheckCircle2 size={16} />{p}</li>)}</ul>
                <div className="stack">{project.stack.map((x) => <span key={x}>{x}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="skills" className="section container">
          <div className="section-label">03 — TOOLKIT</div>
          <div className="toolkit-head">
            <div>
              <h2>The tools I use to turn ideas into interfaces.</h2>
            </div>
            <Code2 size={42} strokeWidth={1.2} />
          </div>
          <div className="skills-grid">
            {skills.map(([name, description], i) => (
              <div className="skill" key={name}>
                <span className="skill-index">{String(i + 1).padStart(2, "0")}</span>
                <div><strong>{name}</strong><p>{description}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="section container">
          <div className="section-label">04 — HOW I WORK</div>
          <div className="principles-grid">
            {principles.map(({ icon: Icon, title, text }) => (
              <div className="principle" key={title}>
                <Icon size={24} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-inner">
            <div className="section-label">05 — LET'S CONNECT</div>
            <h2>Have a frontend problem worth solving?</h2>
            <p>I’m open to frontend engineering opportunities and conversations around React, Angular and TypeScript.</p>
            <a className="primary big" href="mailto:your-email@example.com">
              Start a conversation <Mail size={18} />
            </a>
            <div className="contact-links">
              <a href="https://github.com/VAMSIK16" target="_blank" rel="noreferrer"><Github size={17} /> github.com/VAMSIK16</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <span>© {new Date().getFullYear()} Vamsi Krishna</span>
        <span>Built with React · Vite · Framer Motion</span>
        <button onClick={() => go("home")}><ArrowUpRight size={16} /> Back to top</button>
      </footer>
    </div>
  );
}

export default App;