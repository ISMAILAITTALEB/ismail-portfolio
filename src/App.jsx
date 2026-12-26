import { useEffect, useMemo, useRef, useState } from 'react'
import { CRM_GITHUB_URL, CRM_LIVE_URL, GITHUB_PROFILE_URL, LINKEDIN_URL } from './config.js'

const EMAIL = 'aittalebismail14@gmail.com'
const YEAR = new Date().getFullYear()
const px = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`

const FILTERS = [
  { id: 'all', label: 'All projects' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & API' },
  { id: 'python', label: 'Python' },
  { id: 'realtime', label: 'Real-Time' },
]

const PROJECTS = [
  {
    title: 'Multi-CRM Dashboard',
    tagline: 'Multi-workspace CRM, deployed end to end',
    description:
      'Multi-user, multi-workspace CRM with companies, contacts, deals pipeline, tasks and activity tracking. React frontend on Vercel, Express API and PostgreSQL on Railway, role-based workspace membership.',
    tech: ['React', 'Express', 'PostgreSQL', 'JWT', 'Vercel', 'Railway'],
    categories: ['fullstack'],
    demo: CRM_LIVE_URL,
    repo: CRM_GITHUB_URL,
    image: px(590041),
    featured: true,
    badge: 'Featured · Live on Vercel + Railway',
  },
  {
    title: 'ShopHub E-Commerce',
    tagline: 'Full e-commerce platform with admin panel',
    description:
      'Complete online store: catalogue with real product photos, cart and checkout, orders, reviews, customers and an admin dashboard with sales stats. Laravel Sanctum API, 24 seeded products, 10 backend tests.',
    tech: ['React', 'Laravel', 'MySQL', 'Sanctum', 'PHP'],
    categories: ['fullstack'],
    demo: 'https://ismailaittaleb.github.io/shophub-react-laravel-mysql/',
    repo: 'https://github.com/ISMAILAITTALEB/shophub-react-laravel-mysql',
    image: px(264507),
    featured: true,
    badge: 'Featured',
  },
  {
    title: 'Bookora Booking System',
    tagline: 'Hotel booking with real availability logic',
    description:
      'Room discovery with photos and ratings, date-availability checks that prevent double booking, guest bookings, reviews, admin rooms CRUD and a booking calendar. 12 rooms, 36 bookings, 10 tests.',
    tech: ['React', 'Laravel', 'MySQL', 'Sanctum'],
    categories: ['fullstack'],
    demo: 'https://ismailaittaleb.github.io/bookora-booking-system/',
    repo: 'https://github.com/ISMAILAITTALEB/bookora-booking-system',
    image: px(164595),
    featured: true,
    badge: 'Featured',
  },
  {
    title: 'FlowBoard Real-Time',
    tagline: 'Kanban board + team chat over WebSockets',
    description:
      'Drag-and-drop task board with live team chat, typing indicators and online presence — native WebSockets, no Socket.io. Simulated teammates in the demo reply and move cards in real time. 28 tests.',
    tech: ['React', 'Node.js', 'WebSockets', 'Express', 'MySQL'],
    categories: ['realtime', 'fullstack'],
    demo: 'https://ismailaittaleb.github.io/flowboard-realtime/',
    repo: 'https://github.com/ISMAILAITTALEB/flowboard-realtime',
    image: px(3184465),
    featured: true,
    badge: 'Featured · Real-Time',
  },
  {
    title: 'DevTasks REST API',
    tagline: 'Production-style API, 45 tests, 95.6% coverage',
    description:
      'Project & task management REST API with JWT auth, roles, ownership scoping, validation, rate limiting and Swagger docs. Layered architecture: routes → controllers → services → repositories.',
    tech: ['Node.js', 'Express', 'MySQL', 'JWT', 'Jest'],
    categories: ['backend'],
    demo: 'https://ismailaittaleb.github.io/devtasks-rest-api/',
    repo: 'https://github.com/ISMAILAITTALEB/devtasks-rest-api',
    image: px(546819),
  },
  {
    title: 'Nova AI Chatbot',
    tagline: 'Python NLP assistant — English, French, Darija',
    description:
      'AI portfolio assistant that answers recruiters about my skills, projects and internship. Pure-Python TF-IDF intent classifier, 35 intents and 395 training phrases, follow-up context, 49 tests.',
    tech: ['Python', 'FastAPI', 'TF-IDF', 'NLP', 'SQLite'],
    categories: ['python', 'backend'],
    demo: 'https://ismailaittaleb.github.io/python-ai-chatbot/',
    repo: 'https://github.com/ISMAILAITTALEB/python-ai-chatbot',
    image: px(8386440),
  },
  {
    title: 'SkyCast Weather',
    tagline: 'Live weather from a public API',
    description:
      'Real-time weather for any city in the world via the Open-Meteo public APIs: current conditions, 24-hour temperature chart, 7-day forecast, air quality, favourites and geolocation.',
    tech: ['React', 'Open-Meteo API', 'JavaScript'],
    categories: ['frontend'],
    demo: 'https://ismailaittaleb.github.io/skycast-weather-app/',
    repo: 'https://github.com/ISMAILAITTALEB/skycast-weather-app',
    image: px(1118873),
  },
  {
    title: 'Rental Car Dashboard',
    tagline: 'Fleet management in vanilla JavaScript',
    description:
      'Professional fleet dashboard with full CRUD for cars and bookings, revenue chart, fleet-status donut, search and filters, car photos — HTML, CSS and vanilla JavaScript only, data in localStorage.',
    tech: ['JavaScript', 'HTML', 'CSS', 'localStorage'],
    categories: ['frontend'],
    demo: 'https://ismailaittaleb.github.io/rental-car-dashboard/',
    repo: 'https://github.com/ISMAILAITTALEB/rental-car-dashboard',
    image: px(170811),
  },
  {
    title: 'MySQL School Management',
    tagline: 'Relational database design, 30 students',
    description:
      'School database with students, teachers, courses, enrolments and grades — foreign keys, JOIN / GROUP BY / AVG queries, a Python CLI, and a dashboard with student & teacher profile cards.',
    tech: ['MySQL', 'SQL', 'Python', 'JavaScript'],
    categories: ['backend', 'python'],
    demo: 'https://ismailaittaleb.github.io/mysql-school-management/',
    repo: 'https://github.com/ISMAILAITTALEB/mysql-school-management',
    image: px(256417),
  },
  {
    title: 'Python To-Do List',
    tagline: 'CLI, desktop GUI and web versions',
    description:
      'Task manager in three forms sharing one data file: a Python command-line app, a Tkinter desktop GUI, and a web version with filters and progress tracking.',
    tech: ['Python', 'Tkinter', 'JavaScript'],
    categories: ['python', 'frontend'],
    demo: 'https://ismailaittaleb.github.io/python-todo-list/',
    repo: 'https://github.com/ISMAILAITTALEB/python-todo-list',
    image: px(324028),
  },
  {
    title: 'Calculator',
    tagline: 'Clean calculator in HTML, CSS & JS',
    description:
      'A simple, polished calculator with keyboard support, built as a single HTML file with inline CSS and JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    categories: ['frontend'],
    demo: 'https://ismailaittaleb.github.io/calculator/',
    repo: 'https://github.com/ISMAILAITTALEB/calculator',
    image: px(4386321),
  },
]

const SKILL_GROUPS = [
  {
    title: 'Frontend',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Vite', 'Responsive design'],
    level: 88,
  },
  {
    title: 'Backend',
    skills: ['Laravel', 'Node.js', 'Express', 'Python', 'FastAPI', 'REST APIs', 'JWT auth'],
    level: 85,
  },
  {
    title: 'Database',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL', 'Database design'],
    level: 82,
  },
  {
    title: 'Tools & DevOps',
    skills: ['Git & GitHub', 'Docker', 'Vercel', 'Railway', 'Jest', 'Pytest', 'Postman'],
    level: 80,
  },
]

const STATS = [
  { value: 10, suffix: '+', label: 'Projects shipped' },
  { value: 140, suffix: '+', label: 'Automated tests' },
  { value: 8, suffix: '', label: 'Core technologies' },
  { value: 11, suffix: '', label: 'Live demos online' },
]

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return undefined
    const els = root.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}

function Counter({ value, suffix }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let raf
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (t) => {
          const p = Math.min(1, (t - start) / 1200)
          setN(Math.round(value * (1 - (1 - p) ** 3)))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

const Icon = {
  github: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.11-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.27.41.36.78 1.06 0 2.12v3.15c0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
  ),
  external: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><path d="M15 3h6v6M10 14 21 3" /></svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
  ),
}

function ProjectCard({ project, index }) {
  return (
    <article
      className={`card reveal ${project.featured ? 'card-featured' : ''}`}
      style={{ transitionDelay: `${(index % 4) * 60}ms` }}
    >
      <div className="card-media">
        <img src={project.image} alt="" loading="lazy" />
        {project.badge && <span className="card-badge">{project.badge}</span>}
      </div>
      <div className="card-body">
        <p className="card-index"><span>Nº {String(index + 1).padStart(2, '0')}</span><span>{project.tech[0]}</span></p>
        <h3>{project.title}</h3>
        <p className="card-tagline">{project.tagline}</p>
        <p className="card-desc">{project.description}</p>
        <ul className="tags">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="card-actions">
          {project.demo && (
            <a className="btn btn-primary btn-sm" href={project.demo} target="_blank" rel="noreferrer">
              Live demo {Icon.external}
            </a>
          )}
          <a className="btn btn-ghost btn-sm" href={project.repo} target="_blank" rel="noreferrer">
            {Icon.github} GitHub
          </a>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [filter, setFilter] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const rootRef = useReveal()

  const visible = useMemo(
    () =>
      filter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(filter)),
    [filter],
  )

  // Re-run reveal for cards added by filtering.
  useEffect(() => {
    const els = document.querySelectorAll('.card.reveal:not(.visible)')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [filter])

  const nav = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ]

  return (
    <div ref={rootRef}>
      <a className="skip" href="#projects">Skip to projects</a>
      <header className="nav">
        <a className="logo" href="#top">
          <span className="logo-mark">IA</span>
          Ismail Ait taleb
        </a>
        <nav className={menuOpen ? 'open' : ''} aria-label="Main">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href={`mailto:${EMAIL}`}>Hire me</a>
        </nav>
        <button
          className="burger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-kicker" aria-hidden="true">
            <span>Portfolio — Vol. 01</span><span>Casablanca, Morocco</span><span>Full Stack · {YEAR}</span>
          </div>
          <div className="hero-inner">
            <div className="hero-text">
              <span className="pill">
                <span className="pill-dot" />
                Seeking 6-week PFE internship — Casablanca, from 18 Jan 2027
              </span>
              <h1>
                <span className="line">Ismail</span>
                <span className="line"><em>Ait taleb</em></span>
                <span className="hero-role">Full Stack Developer</span>
              </h1>
              <p className="hero-sub">
                2nd-year OFPPT Développement digital student at ISGI Casablanca.
                I build complete web applications — React frontends, Laravel,
                Node.js and Python backends, MySQL databases — and ship them
                with live demos and automated tests.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#projects">View projects {Icon.arrow}</a>
                <a className="btn btn-ghost" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
                  {Icon.github} GitHub
                </a>
                <a className="btn btn-ghost" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                  {Icon.linkedin} LinkedIn
                </a>
                <a className="btn btn-ghost" href="#contact">{Icon.mail} Contact</a>
              </div>
              <dl className="stats">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <dt><Counter value={s.value} suffix={s.suffix} /></dt>
                    <dd>{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-photo">
                <img src={px(3183150)} alt="" />
                <div className="hero-photo-card">
                  <strong>Multi-CRM Dashboard</strong>
                  <span>React · Express · PostgreSQL — live on Vercel + Railway</span>
                </div>
              </div>
              <div className="hero-chip chip-a">React</div>
              <div className="hero-chip chip-b">Laravel</div>
              <div className="hero-chip chip-c">Python AI</div>
              <div className="hero-chip chip-d">MySQL</div>
              <p className="hero-caption"><span>Fig. 01 — The workspace</span><span>React / Laravel / Python</span></p>
            </div>
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <span key={copy}>
                  React <i>✳</i> <em>Laravel</em> <i>✳</i> Node.js <i>✳</i> <em>Python AI</em> <i>✳</i> MySQL <i>✳</i> <em>PostgreSQL</em> <i>✳</i> Real-Time <i>✳</i> <em>Live demos</em> <i>✳</i>{' '}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="wrap about-grid">
            <div className="reveal">
              <p className="eyebrow">01 — About me</p>
              <h2>Student developer who ships <em>real, working</em> software</h2>
              <p>
                I&apos;m a second-year Full Stack development student in the OFPPT
                Développement digital program at ISGI Casablanca. Instead of only
                studying theory, I build complete products: an e-commerce platform,
                a hotel booking system, a real-time kanban board, a tested REST
                API and an AI chatbot that speaks English, French and Darija.
              </p>
              <p>
                Every project below is public on GitHub with a live demo you can
                open right now. I care about clean architecture, automated tests,
                and interfaces that look professional — navy, blue and white,
                minimal and matching.
              </p>
            </div>
            <ul className="about-facts reveal">
              <li><strong>Education</strong><span>OFPPT Développement digital — Full Stack, ISGI Casablanca (2nd year)</span></li>
              <li><strong>Internship</strong><span>6-week PFE, Casablanca, starting 18 January 2027</span></li>
              <li><strong>Location</strong><span>Casablanca, Morocco</span></li>
              <li><strong>Languages</strong><span>Arabic / Darija, French, English (good level)</span></li>
              <li><strong>Focus</strong><span>React · Laravel · Node.js · Python · MySQL</span></li>
            </ul>
          </div>
        </section>

        <section id="skills" className="section section-alt">
          <div className="wrap">
            <p className="eyebrow reveal">02 — Skills</p>
            <h2 className="reveal">My <em>stack</em></h2>
            <div className="skills-grid">
              {SKILL_GROUPS.map((g, i) => (
                <article
                  className="skill-card reveal"
                  key={g.title}
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <span className="skill-num">({String(i + 1).padStart(2, '0')})</span>
                  <h3>{g.title}</h3>
                  <div className="skill-bar" aria-hidden="true">
                    <span style={{ width: `${g.level}%` }} />
                  </div>
                  <ul className="tags">
                    {g.skills.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="wrap">
            <p className="eyebrow reveal">03 — Portfolio</p>
            <h2 className="reveal">Selected <em>Projects</em></h2>
            <p className="section-sub reveal">
              Ten projects, every one public on GitHub with a live demo.
              Filter by technology area:
            </p>
            <div className="filters reveal" role="tablist" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  className={filter === f.id ? 'active' : ''}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="projects-grid" key={filter}>
              {visible.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i} />
              ))}
            </div>
            {visible.length === 0 && <p className="empty">No projects in this category yet.</p>}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="wrap contact-inner reveal">
            <p className="eyebrow light">04 — Contact</p>
            <h2>Let&apos;s build <em>something</em> together</h2>
            <p>
              I&apos;m looking for a 6-week PFE internship in Casablanca from
              18 January 2027 — frontend, backend or full-stack. The fastest
              way to reach me is email.
            </p>
            <div className="contact-actions">
              <a className="btn btn-light" href={`mailto:${EMAIL}`}>{Icon.mail} {EMAIL}</a>
              <a className="btn btn-outline-light" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                {Icon.linkedin} LinkedIn
              </a>
              <a className="btn btn-outline-light" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
                {Icon.github} GitHub
              </a>
            </div>
            <p className="contact-loc">{Icon.pin} Casablanca, Morocco</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {YEAR} Ismail Ait taleb — Full Stack Developer, Casablanca.</span>
        <span>
          Built with React + Vite ·{' '}
          <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">github.com/ISMAILAITTALEB</a>
        </span>
      </footer>
    </div>
  )
}
