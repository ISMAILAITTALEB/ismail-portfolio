import {
  CRM_GITHUB_URL,
  CRM_LIVE_URL,
  GITHUB_PROFILE_URL,
  LINKEDIN_URL,
  PORTFOLIO_GITHUB_URL,
} from './config.js'

const CURRENT_YEAR = new Date().getFullYear()

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#featured', label: 'Featured project' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

const CRM_FEATURES = [
  {
    title: 'Multiple workspaces',
    text: 'One dashboard for several CRM workspaces, so separate teams or clients keep their own pipelines and records instead of sharing one tangled list.',
  },
  {
    title: 'Contacts & companies',
    text: 'Create, search and edit the people and companies you work with, with the details you need to follow up.',
  },
  {
    title: 'Deals pipeline',
    text: 'Track deals through their stages from first contact to won or lost, so nothing quietly goes stale.',
  },
  {
    title: 'Tasks & follow-ups',
    text: 'Attach next actions to records and see what is due, instead of relying on memory or scattered notes.',
  },
  {
    title: 'REST API',
    text: 'An Express API sits between the interface and the database, keeping business rules and validation on the server.',
  },
  {
    title: 'Relational data model',
    text: 'PostgreSQL stores workspaces, contacts, companies, deals and tasks with real relationships between them.',
  },
]

const ARCHITECTURE = [
  {
    layer: 'Frontend',
    tech: 'React + Vite',
    host: 'Deployed on Vercel',
    text: 'The dashboard interface. A static build served from Vercel, talking to the API over HTTPS.',
  },
  {
    layer: 'Backend API',
    tech: 'Node.js + Express',
    host: 'Deployed on Railway',
    text: 'REST endpoints for workspaces, contacts, companies, deals and tasks, with server-side validation.',
  },
  {
    layer: 'Database',
    tech: 'PostgreSQL',
    host: 'Hosted alongside the API',
    text: 'Relational storage for every workspace and record, with foreign keys keeping the data consistent.',
  },
]

const SKILL_GROUPS = [
  {
    title: 'Frontend',
    skills: ['React', 'JavaScript (ES modules)', 'Vite', 'HTML & semantic markup', 'CSS — responsive layout, Flexbox & Grid'],
  },
  {
    title: 'Backend & data',
    skills: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'SQL & relational modelling'],
  },
  {
    title: 'Tools & deployment',
    skills: ['Git & GitHub', 'npm', 'Vercel', 'Railway', 'Environment-based configuration'],
  },
]

// Existing public repositories, linked as they are. Descriptions stay
// honest about what each repo is: smaller projects and learning work
// alongside the featured CRM, with no invented results or metrics.
const OTHER_PROJECTS = [
  {
    name: 'sortie-scolaire',
    url: 'https://github.com/ISMAILAITTALEB/sortie-scolaire',
    tag: 'Web project',
    text: 'A project built around organising a school outing (“sortie scolaire” in French) — working through a real-world, form-and-list style problem in the browser.',
  },
  {
    name: 'calculator',
    url: 'https://github.com/ISMAILAITTALEB/calculator',
    tag: 'JavaScript exercise',
    text: 'A calculator built to practise handling user input, state and arithmetic logic in a small, self-contained interface.',
  },
  {
    name: 'react',
    url: 'https://github.com/ISMAILAITTALEB/react',
    tag: 'React practice',
    text: 'Early React work: components, props and state, and getting comfortable with the component model this portfolio and the CRM are built on.',
  },
  {
    name: 'react-2-',
    url: 'https://github.com/ISMAILAITTALEB/react-2-',
    tag: 'React practice',
    text: 'A follow-up React repository continuing that practice — iterating on component structure and rendering.',
  },
  {
    name: 'testgithub',
    url: 'https://github.com/ISMAILAITTALEB/testgithub',
    tag: 'Git & GitHub practice',
    text: 'A first repository for learning the Git and GitHub workflow itself: commits, pushes and keeping code in version control.',
  },
]

function ExternalLink({ href, className, children, label }) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Ismail Ait taleb — home">
            <span className="brand-mark" aria-hidden="true">
              IA
            </span>
            <span className="brand-name">Ismail Ait taleb</span>
          </a>
          <nav aria-label="Main">
            <ul className="nav-list">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section className="hero" id="top" aria-labelledby="hero-heading">
          <div className="container">
            <p className="eyebrow">Web developer</p>
            <h1 id="hero-heading">
              Hi, I&rsquo;m Ismail Ait taleb. I build web apps with React,
              Express and PostgreSQL.
            </h1>
            <p className="hero-lede">
              My main project is a <strong>Multi-CRM Dashboard</strong> — a
              full-stack application with a React frontend, an Express API and
              a PostgreSQL database. This page collects that work and the
              smaller projects I learned on, all open on GitHub.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#featured">
                See the featured project
              </a>
              <ExternalLink
                className="button button-secondary"
                href={GITHUB_PROFILE_URL}
                label="Ismail Ait taleb on GitHub (opens in a new tab)"
              >
                GitHub — ISMAILAITTALEB
              </ExternalLink>
            </div>
            <ul className="hero-stack" aria-label="Main technologies">
              <li>React</li>
              <li>Vite</li>
              <li>Node.js</li>
              <li>Express</li>
              <li>PostgreSQL</li>
              <li>Vercel</li>
              <li>Railway</li>
            </ul>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="container narrow">
            <h2 id="about-heading">About</h2>
            <p>
              I&rsquo;m a web developer focused on JavaScript across the whole
              stack: React interfaces on the front, Node.js and Express APIs
              in the middle, and PostgreSQL underneath. I like building
              complete, usable applications rather than isolated demos — which
              is why my main project is a CRM dashboard that has to handle
              real data, real relationships between records, and the
              day-to-day workflow of following up with people.
            </p>
            <p>
              The repositories below show that progression honestly: small
              exercises and React practice first, then a full-stack product
              with a deployed architecture. Everything is public on{' '}
              <ExternalLink href={GITHUB_PROFILE_URL}>
                github.com/ISMAILAITTALEB
              </ExternalLink>
              , so you can read the code rather than take my word for it.
            </p>
          </div>
        </section>

        {/* ---------- Featured project ---------- */}
        <section
          className="section section-alt"
          id="featured"
          aria-labelledby="featured-heading"
        >
          <div className="container">
            <p className="eyebrow">Featured project</p>
            <h2 id="featured-heading">Multi-CRM Dashboard</h2>
            <p className="section-lede">
              A customer relationship management dashboard that supports
              multiple workspaces in one application. Each workspace keeps its
              own contacts, companies, deals and tasks, so different teams or
              clients can be managed side by side without mixing their data.
              It is the project where the frontend, API and database all have
              to work together — and the best example of how I build.
            </p>

            <div className="hero-actions">
              {CRM_LIVE_URL ? (
                <ExternalLink
                  className="button button-primary"
                  href={CRM_LIVE_URL}
                  label="Open the live Multi-CRM Dashboard (opens in a new tab)"
                >
                  Open the live dashboard
                </ExternalLink>
              ) : null}
              <ExternalLink
                className={
                  CRM_LIVE_URL
                    ? 'button button-secondary'
                    : 'button button-primary'
                }
                href={CRM_GITHUB_URL}
                label="Multi-CRM Dashboard source code on GitHub (opens in a new tab)"
              >
                View source on GitHub
              </ExternalLink>
            </div>
            {!CRM_LIVE_URL && (
              <p className="note">
                The live deployment link will appear here once the dashboard
                is published; until then, the source code on GitHub is the
                best way to explore it.
              </p>
            )}

            <h3 className="subheading">What it does</h3>
            <ul className="card-grid">
              {CRM_FEATURES.map((feature) => (
                <li className="card" key={feature.title}>
                  <h4>{feature.title}</h4>
                  <p>{feature.text}</p>
                </li>
              ))}
            </ul>

            <h3 className="subheading">How it&rsquo;s built</h3>
            <ol className="arch-flow">
              {ARCHITECTURE.map((part, index) => (
                <li className="arch-step" key={part.layer}>
                  <p className="arch-layer">{part.layer}</p>
                  <p className="arch-tech">{part.tech}</p>
                  <p className="arch-host">{part.host}</p>
                  <p>{part.text}</p>
                  {index < ARCHITECTURE.length - 1 && (
                    <span className="arch-arrow" aria-hidden="true">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <p className="note">
              The frontend and backend deploy independently — Vercel for the
              React build, Railway for the Express API and PostgreSQL — and
              are wired together through environment variables, so each part
              can be updated or moved without touching the others.
            </p>
          </div>
        </section>

        {/* ---------- Other projects ---------- */}
        <section
          className="section"
          id="projects"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <h2 id="projects-heading">Other projects</h2>
            <p className="section-lede">
              Smaller public repositories on my GitHub. These are learning
              projects and exercises — the foundation the CRM is built on —
              described as they are.
            </p>
            <ul className="card-grid">
              {OTHER_PROJECTS.map((project) => (
                <li className="card project-card" key={project.name}>
                  <p className="project-tag">{project.tag}</p>
                  <h3>
                    <ExternalLink
                      href={project.url}
                      label={`${project.name} on GitHub (opens in a new tab)`}
                    >
                      {project.name}
                    </ExternalLink>
                  </h3>
                  <p>{project.text}</p>
                  <p className="project-link">
                    <ExternalLink
                      href={project.url}
                      label={`${project.name} repository on GitHub (opens in a new tab)`}
                    >
                      github.com/ISMAILAITTALEB/{project.name} →
                    </ExternalLink>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <section
          className="section section-alt"
          id="skills"
          aria-labelledby="skills-heading"
        >
          <div className="container">
            <h2 id="skills-heading">Skills</h2>
            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div className="card" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul className="skill-list">
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section
          className="section"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <div className="container narrow">
            <h2 id="contact-heading">Contact</h2>
            <p>
              The best way to reach me is on LinkedIn, and to see my work is
              through GitHub — every project on this page, including this
              portfolio itself, is public there.
            </p>
            <div className="hero-actions">
              <ExternalLink
                className="button button-primary"
                href={GITHUB_PROFILE_URL}
                label="Ismail Ait taleb on GitHub (opens in a new tab)"
              >
                github.com/ISMAILAITTALEB
              </ExternalLink>
              <ExternalLink
                className="button button-secondary"
                href={LINKEDIN_URL}
                label="Ismail Ait taleb on LinkedIn (opens in a new tab)"
              >
                LinkedIn
              </ExternalLink>
              <ExternalLink
                className="button button-secondary"
                href={PORTFOLIO_GITHUB_URL}
                label="Source code of this portfolio on GitHub (opens in a new tab)"
              >
                This site&rsquo;s source code
              </ExternalLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {CURRENT_YEAR} Ismail Ait taleb</p>
          <p>
            Built with React and Vite ·{' '}
            <ExternalLink href={GITHUB_PROFILE_URL}>
              GitHub: ISMAILAITTALEB
            </ExternalLink>
          </p>
        </div>
      </footer>
    </>
  )
}
