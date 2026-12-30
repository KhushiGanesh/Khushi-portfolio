import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, Phone, Send, Sparkles, X, Code2, Database, Layers3, ExternalLink, Download, BriefcaseBusiness, GraduationCap, Award, Terminal } from 'lucide-react'

const email = 'khushipalankar710@gmail.com'
const phone = '+91 7892129359'
const resumePath = '/Khushi-Palankar-Resume.pdf'
// Add your profile URLs here when ready. Keep blank until you have the exact links.
const socials = { github: 'https://github.com/KhushiGanesh', linkedin: 'https://www.linkedin.com/in/khushi-palankar-66a027261/' }

const projects = [
  
{
  number: '01',
  title: 'ADTS – Aircraft Defects Tracking System',
  category: 'Live Full Stack Java Application',
  description: 'A full-stack aircraft maintenance tracking application that manages aircraft records, defect (snag) reporting, historical snag searches, rectifications and approval workflows. Deployed as a live demonstration using synthetic data.',
  stack: [
    'Java',
    'Spring Boot',
    'REST APIs',
    'React',
    'PostgreSQL',
    'Docker',
    'Render',
    'Vercel'
  ],
  accent: 'from-sky-500/25 via-cyan-500/10 to-transparent',
  icon: Database,
  liveUrl: 'https://aircraft-defects-tracking-system.vercel.app/',
  githubUrl: 'https://github.com/KhushiGanesh/aircraft-defects-tracking-system',
  highlights: [
    'Aircraft records and snag management',
    'Searchable historical Snag Tree',
    'Rectification and approval workflows',
    'Live deployment with PostgreSQL database'
  ]
},
  {
    number: '02', title: 'AQIP – Quality Improvement Portal', category: 'Enterprise Quality Workflow Application',
    description: 'An ongoing portal project to support quality-improvement proposals, completion reports and responsibility workflows in an offline enterprise environment.',
    stack: ['C#', 'ASP.NET MVC', 'SQL Server', 'HTML', 'CSS', 'JavaScript'],
    accent: 'from-violet-500/25 via-indigo-500/10 to-transparent', icon: Layers3,
    highlights: ['Proposal and completion-report workflows', 'Responsibility routing and review stages', 'Designed for deployment on an internal server']
  },
  {
    number: '03', title: 'Trip Trove', category: 'Community-Centric Travel Platform',
    description: 'A travel platform focused on Karnataka, bringing travellers together through profiles, forums, blogs and events, with interactive maps and route-planning tools.',
    stack: ['JavaScript', 'HTML', 'CSS', 'MySQL', 'Leaflet / OpenStreetMap'],
    accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent', icon: MapPin,
    highlights: ['Community profiles, forums and travel blogs', 'Interactive maps and route planning', 'Distance measurement and travel discovery']
  },
  {
    number: '04', title: 'BuyBuddy', category: 'E-commerce Platform',
    description: 'An e-commerce application with product management for administrators, user authentication, product browsing and an integrated payment flow.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Firebase', 'Firestore', 'Redux', 'Razorpay'],
    accent: 'from-cyan-500/20 via-blue-500/10 to-transparent', icon: Layers3,
    highlights: ['Admin product creation and modification', 'Firebase authentication and Firestore storage', 'Razorpay payment gateway integration']
  },
  {
    number: '05', title: 'Disease Diagnosis System', category: 'Machine Learning Web Application',
    description: 'A web-based application that analyses user-entered symptoms and uses a machine-learning model to predict potential diseases.',
    stack: ['Spring Boot', 'MySQL', 'Python', 'Machine Learning', 'HTML', 'CSS', 'JavaScript'],
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent', icon: Code2,
    highlights: ['Symptom-based prediction workflow', 'Machine-learning model integration', 'Interactive web interface']
  },
]

const skills = [
  { title: 'Backend Development', icon: Terminal, items: ['Java', 'Spring Boot', 'JDBC', 'JSP', 'RESTful APIs'] },
  { title: 'Frontend Development', icon: Code2, items: ['HTML5', 'CSS3', 'JavaScript', 'React'] },
  { title: 'Databases', icon: Database, items: ['MySQL', 'Oracle SQL', 'Firebase', 'Firestore'] },
  { title: 'Tools & Workflow', icon: Layers3, items: ['GitHub', 'Postman', 'Razorpay'] },
]

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: 'easeOut' } } }
function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .14 }} transition={{ delay }} className={className}>{children}</motion.div>
}
function SectionHeading({ eyebrow, title, detail }) {
  return <div className="mb-12 max-w-2xl"><p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2>{detail && <p className="mt-4 leading-7 text-slate-400">{detail}</p>}</div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Contact', '#contact']]

  function handleSubmit(e) {
    e.preventDefault()
    const subject = encodeURIComponent(form.subject || `Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`Hi Khushi,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return <div className="min-h-screen overflow-hidden bg-ink text-slate-100 selection:bg-violet-400/30 selection:text-white">
    <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden"><div className="orb orb-one"/><div className="orb orb-two"/><div className="grid-overlay"/></div>
    <header className="site-header"><nav className="container-shell flex h-20 items-center justify-between">
      <a href="#home" className="brand">KP<span>.</span></a>
      <div className="hidden items-center gap-8 md:flex">{nav.map(([label, href]) => <a key={label} href={href} className="nav-link">{label}</a>)}</div>
      <a href="#contact" className="button-outline hidden md:inline-flex">Let's talk <ArrowUpRight size={15}/></a>
      <button className="rounded-lg border border-white/10 p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </nav>{menuOpen && <div className="mobile-menu md:hidden">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</div>}</header>

    <main className="relative z-10">
      <section id="home" className="container-shell hero-section">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="availability"><span className="status-dot"/> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES</motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .15 }} className="hero-intro">Hello, I'm</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2, duration: .7 }} className="hero-title">Khushi Ganesh<br/><span>Palankar.</span></motion.h1>
          <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }} className="hero-role">Full Stack Java Developer <span className="role-divider">/</span> Software Engineer</motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }} className="hero-description">I build practical web applications with Java, Spring Boot and modern web technologies. I enjoy turning complex problems into thoughtful, reliable software.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="button-primary">Explore my work <ArrowRight size={16}/></a>
            <a href={resumePath} download="Khushi-Palankar-Resume.pdf" className="button-outline"><Download size={16}/> Download CV</a>
          </motion.div>
          <div className="hero-socials"><a href={`mailto:${email}`} aria-label="Email"><Mail size={17}/></a>{socials.github && <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>}{socials.linkedin && <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>}<span className="social-line"/><span className="text-xs text-slate-500">Bengaluru, India</span></div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .25 }} className="hero-visual">
          <div className="visual-glow"/><div className="code-window"><div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>developer.java</span><span className="window-lock">●</span></div>
            <div className="code-content"><div className="code-line"><span className="line-no">01</span><span><b className="code-purple">public class</b> <b className="code-blue">Developer</b> {'{'}</span></div><div className="code-line"><span className="line-no">02</span><span className="indent"><b className="code-purple">String</b> name = <b className="code-green">"Khushi"</b>;</span></div><div className="code-line"><span className="line-no">03</span><span className="indent"><b className="code-purple">String</b> focus = <b className="code-green">"Java Full Stack"</b>;</span></div><div className="code-line"><span className="line-no">04</span><span className="indent"><b className="code-purple">String[]</b> skills = {'{'}</span></div><div className="code-line"><span className="line-no">05</span><span className="indent2 code-green">"Spring Boot", "SQL",</span></div><div className="code-line"><span className="line-no">06</span><span className="indent2 code-green">"REST APIs", "React"</span></div><div className="code-line"><span className="line-no">07</span><span className="indent">{'}'};</span></div><div className="code-line"><span className="line-no">08</span><span className="indent"><b className="code-purple">boolean</b> lovesBuilding = <b className="code-orange">true</b>;</span></div><div className="code-line"><span className="line-no">09</span><span>{'}'}</span></div><div className="code-cursor"/></div>
          </div><div className="floating-chip chip-top"><Sparkles size={15}/> Curious mind. Clean code.</div><div className="floating-chip chip-bottom"><span className="chip-check">✓</span> Always learning, always building</div>
        </motion.div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>

      <section id="about" className="section-space"><div className="container-shell"><SectionHeading eyebrow="01 / ABOUT ME" title="A little about me." detail="A curious developer with a strong foundation in computer science and a passion for building useful digital experiences."/>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal><div className="about-copy"><p>I'm a Computer Science and Engineering graduate from <strong>MVJ College of Engineering, Bengaluru</strong>, with a <strong>9.14 CGPA</strong>. My focus is full-stack development, especially building backend services and web applications with Java and Spring Boot.</p><p>Through hands-on projects and development training, I've worked with REST APIs, relational databases, frontend technologies and application integrations. I enjoy learning by building, debugging and improving real features.</p><p>I'm looking forward to contributing to a collaborative engineering team, growing as a developer and creating software that solves meaningful problems.</p><a href={resumePath} download="Khushi-Palankar-Resume.pdf" className="text-link mt-3">View my resume <ArrowUpRight size={15}/></a></div></Reveal>
          <Reveal delay={.12}><div className="stats-grid"><div className="stat-card"><span className="stat-value">9.14</span><span className="stat-label">CGPA</span><span className="stat-note">Engineering</span></div><div className="stat-card"><span className="stat-value">03</span><span className="stat-label">FEATURED PROJECTS</span><span className="stat-note">Built and explored</span></div><div className="stat-card"><span className="stat-value">2026</span><span className="stat-label">GRADUATE</span><span className="stat-note">Computer Science</span></div><div className="stat-card"><span className="stat-value">∞</span><span className="stat-label">CURIOSITY</span><span className="stat-note">Always learning</span></div></div></Reveal>
        </div>
      </div></section>

      <section id="skills" className="section-space"><div className="container-shell"><SectionHeading eyebrow="02 / WHAT I WORK WITH" title="My technical toolkit." detail="Technologies and tools I've used in coursework, training and project development."/>
        <div className="grid gap-4 sm:grid-cols-2">{skills.map((group, i) => <Reveal key={group.title} delay={i * .06}><div className="skill-card"><div className="skill-heading"><div className="skill-icon"><group.icon size={19}/></div><h3>{group.title}</h3></div><div className="flex flex-wrap gap-2">{group.items.map(item => <span className="skill-pill" key={item}>{item}</span>)}</div></div></Reveal>)}</div>
      </div></section>

      <section id="experience" className="section-space"><div className="container-shell"><SectionHeading eyebrow="03 / EXPERIENCE & LEARNING" title="Where I've been growing." detail="A mix of structured learning, practical development and project experience."/>
        <div className="timeline">
          <Reveal><div className="timeline-item"><div className="timeline-marker"><BriefcaseBusiness size={16}/></div><div className="timeline-content"><div className="flex flex-wrap items-start justify-between gap-2"><div><h3>Specialized Project Work Intern</h3><p className="timeline-org">Hindustan Aeronautics Limited (HAL) · Overhaul Division, IT Department</p></div><span className="timeline-date">Oct 2026 – Present</span></div><p className="timeline-desc">Contributing to enterprise software projects focused on aircraft defect tracking and quality-improvement workflows. Current work includes ADTS and AQIP, designed around the needs of an offline internal environment.</p><div className="flex flex-wrap gap-2">{['Enterprise Applications','Aircraft Maintenance','Workflow Systems','Database Design'].map(x=><span className="mini-tag" key={x}>{x}</span>)}</div></div></div></Reveal>
          <Reveal delay={.05}><div className="timeline-item"><div className="timeline-marker"><BriefcaseBusiness size={16}/></div><div className="timeline-content"><div className="flex flex-wrap items-start justify-between gap-2"><div><h3>Full Stack Java Development Intern</h3><p className="timeline-org">Dhee Coding Lab</p></div><span className="timeline-date">Jan 2026 – Present</span></div><p className="timeline-desc">Hands-on training in Java, Spring Boot, RESTful APIs, HTML, CSS, JavaScript and SQL, with a focus on full-stack web application development and practical implementation.</p><div className="flex flex-wrap gap-2">{['Java','Spring Boot','REST APIs','SQL'].map(x=><span className="mini-tag" key={x}>{x}</span>)}</div></div></div></Reveal>
          <Reveal delay={.08}><div className="timeline-item"><div className="timeline-marker"><GraduationCap size={16}/></div><div className="timeline-content"><div className="flex flex-wrap items-start justify-between gap-2"><div><h3>B.E. – Computer Science and Engineering</h3><p className="timeline-org">MVJ College of Engineering · Bengaluru</p></div><span className="timeline-date">2022 – 2026</span></div><p className="timeline-desc">Graduated with a CGPA of 9.14, building foundations in programming, databases, software development and problem-solving.</p></div></div></Reveal>
          <Reveal delay={.16}><div className="timeline-item"><div className="timeline-marker"><Award size={16}/></div><div className="timeline-content"><div className="flex flex-wrap items-start justify-between gap-2"><div><h3>Project Expo Participant</h3><p className="timeline-org">Trip Trove · MVJ College of Engineering</p></div><span className="timeline-date">May 2024</span></div><p className="timeline-desc">Presented a full-stack travel platform with community features, interactive maps and transport-related integrations; gained experience in project demonstration and communication.</p></div></div></Reveal>
        </div>
      </div></section>

      <section id="projects" className="section-space"><div className="container-shell"><SectionHeading eyebrow="04 / SELECTED WORK" title="Projects I'm proud of." detail="A selection of applications that helped me explore full-stack development, integrations and applied machine learning."/>
        <div className="space-y-5">{projects.map((project, i) => <Reveal key={project.number} delay={i * .08}><article className="project-card"><div className={`project-art bg-gradient-to-br ${project.accent}`}><div className="project-art-grid"/><div className="project-number">{project.number}</div><div className="project-symbol"><project.icon size={43} strokeWidth={1.25}/></div><span className="project-art-caption">{project.category}</span></div><div className="project-info"><p className="eyebrow">FEATURED PROJECT</p><div className="flex items-center justify-between gap-3"><h3>{project.title}</h3><span className="project-arrow"><ArrowUpRight size={18}/></span></div><p className="project-description">{project.description}</p><ul className="project-highlights">{project.highlights.map(h=><li key={h}>{h}</li>)}</ul>
<div className="mt-6 flex flex-wrap gap-2">
  {project.stack.map(s => (
    <span className="mini-tag" key={s}>{s}</span>
  ))}
</div>

{(project.liveUrl || project.githubUrl) && (
  <div className="mt-7 flex flex-wrap gap-3">
    {project.liveUrl && (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        className="button-primary"
      >
        Live Demo <ExternalLink size={15} />
      </a>
    )}

    {project.githubUrl && (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
        className="button-outline"
      >
        <Github size={16} /> GitHub Source
      </a>
    )}
  </div>
)}</div></article></Reveal>)}</div>
      </div></section>

      <section id="certifications" className="section-space"><div className="container-shell"><SectionHeading eyebrow="05 / CERTIFICATIONS" title="Learning beyond the classroom."/>
        <div className="grid gap-3 md:grid-cols-2">{['Postman API Fundamentals Certification','Introduction to Google Cloud Platform – SkillUP','HTML – Spoken Tutorial, IIT Bombay','Java – Spoken Tutorial, IIT Bombay'].map((c,i)=><Reveal key={c} delay={i*.05}><div className="cert-card"><div className="cert-icon"><Award size={18}/></div><span>{c}</span><ArrowUpRight className="ml-auto text-slate-600" size={16}/></div></Reveal>)}</div>
      </div></section>

      <section id="contact" className="section-space pb-28"><div className="container-shell"><div className="contact-panel"><div className="contact-orb"/><div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div className="relative"><p className="eyebrow">06 / GET IN TOUCH</p><h2 className="contact-title">Have a project<br/>or opportunity in mind<span>?</span></h2><p className="mt-5 max-w-md leading-7 text-slate-400">I'm open to conversations about software development roles, collaboration and interesting projects. Let's connect.</p><div className="mt-9 space-y-4"><a className="contact-detail" href={`mailto:${email}`}><span><Mail size={17}/></span>{email}</a><a className="contact-detail" href={`tel:${phone.replaceAll(' ','')}`}><span><Phone size={17}/></span>{phone}</a><div className="contact-detail"><span><MapPin size={17}/></span>Bengaluru, Karnataka, India</div></div><div className="mt-8 flex gap-3">{socials.github && <a className="social-button" href={socials.github} target="_blank" rel="noreferrer"><Github size={18}/></a>}{socials.linkedin && <a className="social-button" href={socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/></a>}<a className="social-button" href={`mailto:${email}`}><Mail size={18}/></a></div></div>
        <form onSubmit={handleSubmit} className="contact-form"><div className="grid gap-4 sm:grid-cols-2"><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Jane Smith"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="jane@example.com"/></label></div><label>Subject<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Let's work together"/></label><label>Your message<textarea required rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me a little about what you have in mind..."/></label><button type="submit" className="button-primary w-full justify-center">Send message <Send size={16}/></button><p className="form-note">This form opens your default email app with your message pre-filled. It does not store or transmit your details through this website.</p>{sent && <p className="text-xs text-violet-300">Your email app should open with the message ready to send.</p>}</form>
      </div></div></div></section>
    </main>
    <footer className="container-shell footer"><a href="#home" className="brand">KP<span>.</span></a><p>Designed & built with care by Khushi Palankar.</p><a href="#home" className="back-top">Back to top ↑</a><span className="footer-copy">© {new Date().getFullYear()} Khushi Palankar</span></footer>
  </div>
}
