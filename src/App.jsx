
import { useState } from 'react'

const navItems = [
  ['01', 'Home', '#home'],
  ['02', 'About', '#about'],
  ['03', 'Works', '#works'],
  ['04', 'Experience', '#experience'],
  ['05', 'Skills', '#skills'],
  ['06', 'Contact', '#contact'],
]

const projects = [
  {
    number: '01',
    title: 'Career Insight',
    type: 'JAVA / FULL-STACK WEB PLATFORM',
    description:
      'A career guidance platform recommending career paths based on student interests and skill profiles, with user management, recommendations and database operations.',
    stack: ['Java', 'MySQL', 'Full Stack'],
  },
  {
    number: '02',
    title: 'Code Clash',
    type: 'GAMIFIED PROGRAMMING PLATFORM',
    description:
      'Clash-of-Clans-inspired learning platform that maps programming curriculum to a village-upgrade progression system with real-time features using WebSockets and Redis.',
    stack: ['WebSockets', 'Redis', 'Gamification'],
  },
  {
    number: '03',
    title: 'Memory Map',
    type: 'KNOWLEDGE GRAPH / WEB APP',
    description:
      'A concept-mapping tool that converts study material into structured, interconnected knowledge maps for organizing ideas and relationships.',
    stack: ['React', 'Knowledge Graph', 'UI Design'],
  },
  {
    number: '04',
    title: 'Global Climate Clock',
    type: 'DATA VISUALIZATION / CLIMATE TECH',
    description:
      'An interactive dashboard displaying climate indicators such as CO₂, temperature and sea level through a live animated clock interface.',
    stack: ['Dashboard', 'Data Visualization', 'Animation'],
  },
]

const skills = {
  Development: [
    'Java',
    'JavaScript',
    'Spring Boot',
    'REST APIs',
    'React.js',
    'HTML5',
    'CSS3',
  ],
  Data: [
    'MySQL',
    'SQL Queries',
    'Database Design',
    'C',
    'C++',
  ],
  Tools: [
    'GitHub',
    'IntelliJ IDEA',
    'VS Code',
    'Maven',
    'OOP',
    'DSA',
  ],
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)

  const theme = dark
    ? 'bg-[#171717] text-[#f4f4ef]'
    : 'bg-[#f2f2ee] text-[#111111]'

  const panel = dark ? 'bg-[#242424]' : 'bg-white'
  const muted = dark ? 'text-neutral-400' : 'text-neutral-500'
  const border = dark ? 'border-white/15' : 'border-black/15'

  return (
    <main
      className={`min-h-screen ${theme} transition-colors duration-500`}
    >
      {/* DESKTOP SIDEBAR */}
      <aside
        className={`fixed left-0 top-0 z-40 hidden h-screen w-[270px] flex-col justify-between border-r ${border} p-8 lg:flex`}
      >
        <div>
          <a
            href="#home"
            className="display-font text-3xl font-bold tracking-[-0.08em]"
          >
            TM<span className="text-neutral-400">.</span>
          </a>

          <p
            className={`mt-2 text-[10px] uppercase tracking-[0.24em] ${muted}`}
          >
            Personal Portfolio
          </p>
        </div>

        <nav className="space-y-5">
          {navItems.map(([number, label, href]) => (
            <a
              key={number}
              href={href}
              className={`group flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] ${muted} hover:text-current`}
            >
              <span>{label}</span>
              <span className="opacity-50 transition group-hover:opacity-100">
                {number}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-4 text-[10px] uppercase tracking-[0.16em]">
          <a
            className={`block ${muted} hover:text-current`}
            href="https://github.com/chalkydrop"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            className={`block ${muted} hover:text-current`}
            href="https://www.linkedin.com/in/thijol-meri-m-26142630a"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <button
            onClick={() => setDark(!dark)}
            className={`rounded-full border ${border} px-4 py-2 text-[10px] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black`}
          >
            {dark ? 'Light mode ◐' : 'Dark mode ◑'}
          </button>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <header
        className={`sticky top-0 z-30 flex items-center justify-between border-b ${border} px-5 py-4 backdrop-blur lg:hidden ${
          dark ? 'bg-[#171717]/90' : 'bg-[#f2f2ee]/90'
        }`}
      >
        <a
          href="#home"
          className="display-font text-2xl font-bold tracking-[-0.08em]"
        >
          TM.
        </a>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            className={`rounded-full border ${border} px-3 py-2 text-xs`}
          >
            {dark ? '☼' : '◐'}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-sm font-semibold uppercase tracking-widest"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div
          className={`fixed inset-x-0 top-[65px] z-20 border-b ${border} ${panel} p-6 lg:hidden`}
        >
          <nav className="space-y-5">
            {navItems.map(([number, label, href]) => (
              <a
                key={number}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex justify-between text-sm font-semibold uppercase tracking-widest"
              >
                {label}
                <span className={muted}>{number}</span>
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* MAIN CONTENT */}
      <div className="lg:ml-[270px]">

        {/* HERO SECTION */}
        <section
          id="home"
          className="section-grid relative min-h-[calc(100vh-65px)] overflow-hidden px-6 py-12 sm:px-10 lg:min-h-screen lg:px-16 lg:py-14"
        >
          {/* TOP LABEL */}
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em]">
            <span>Thijol Meri M / 00</span>
            <span className={muted}>
              Open to Global Opportunities
            </span>
          </div>

          {/* NAME + PROFILE PHOTO */}
          <div className="grid items-center gap-12 pt-20 lg:grid-cols-[1fr_0.65fr] lg:pt-24">

            {/* NAME SECTION */}
            <div>
              <p
                className={`mb-5 text-xs font-semibold uppercase tracking-[0.25em] ${muted}`}
              >
                Java Full Stack Developer
              </p>

              <h1 className="display-font text-[clamp(4.5rem,11vw,10rem)] font-semibold leading-[0.78] tracking-[-0.095em]">
                THIJOL
                <br />
                <span className={muted}>MERI. M</span>
              </h1>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#works"
                  className={`rounded-full border ${border} px-5 py-3 text-xs font-semibold uppercase tracking-widest transition hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black`}
                >
                  Explore Work ↗
                </a>

                <a
                  href="#contact"
                  className={`rounded-full border ${border} px-5 py-3 text-xs font-semibold uppercase tracking-widest ${muted} transition hover:text-current`}
                >
                  Contact Me
                </a>
              </div>
            </div>

            {/* PROFILE PHOTO SECTION */}
            <div className="flex justify-center lg:justify-end">

              {/* DESIGNED SQUARE FRAME */}
              <div className="profile-frame relative h-[280px] w-[280px] sm:h-[350px] sm:w-[350px] lg:h-[390px] lg:w-[390px]">

                {/* OUTER FRAME */}
                <div
                  className={`absolute -inset-3 border ${border}`}
                ></div>

                {/* TOP LEFT CORNER */}
                <span
                  className={`absolute -left-5 -top-5 h-10 w-10 border-l-2 border-t-2 ${
                    dark ? 'border-white' : 'border-black'
                  }`}
                ></span>

                {/* TOP RIGHT CORNER */}
                <span
                  className={`absolute -right-5 -top-5 h-10 w-10 border-r-2 border-t-2 ${
                    dark ? 'border-white' : 'border-black'
                  }`}
                ></span>

                {/* BOTTOM LEFT CORNER */}
                <span
                  className={`absolute -bottom-5 -left-5 h-10 w-10 border-b-2 border-l-2 ${
                    dark ? 'border-white' : 'border-black'
                  }`}
                ></span>

                {/* BOTTOM RIGHT CORNER */}
                <span
                  className={`absolute -bottom-5 -right-5 h-10 w-10 border-b-2 border-r-2 ${
                    dark ? 'border-white' : 'border-black'
                  }`}
                ></span>

                {/* IMAGE */}
                <div
                  className={`relative h-full w-full overflow-hidden border-4 ${
                    dark
                      ? 'border-[#f4f4ef]'
                      : 'border-[#1a1a1a]'
                  } bg-neutral-200`}
                >
                  <img
                    src="/images/profile.jpg"
                    alt="Thijol Meri M"
                    className="h-full w-full object-cover grayscale transition duration-700 hover:scale-105"
                  />

                  {/* IMAGE OVERLAY */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>

                {/* IMAGE LABEL */}
                <div
                  className={`absolute -bottom-10 right-0 text-[9px] font-semibold uppercase tracking-[0.2em] ${muted}`}
                >
                  Portrait / 01
                </div>

                {/* SIDE LABEL */}
                <div
                  className={`absolute -left-14 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[9px] font-semibold uppercase tracking-[0.25em] sm:block ${muted}`}
                >
                  Creative Developer
                </div>
              </div>
            </div>
          </div>

          {/* DESCRIPTION + ABOUT CARD */}
          <div className="mt-24 grid items-end gap-10 lg:grid-cols-[1fr_0.8fr]">

            {/* DESCRIPTION */}
            <div>
              <p className={`max-w-sm text-xs leading-6 ${muted}`}>
                A creative space where ideas evolve, code comes to life,
                and innovation shapes my journey.
              </p>
            </div>

            {/* ABOUT CARD */}
            <div
              className={`relative max-w-md justify-self-end ${
                dark
                  ? 'bg-[#f4f4ef] text-black'
                  : 'bg-[#1a1a1a] text-white'
              } p-6 sm:p-8`}
            >
              <div className="flex items-start justify-between gap-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">
                  About / 01
                </p>

                <span className="text-xl">↗</span>
              </div>

              <h2 className="display-font mt-10 text-3xl font-semibold leading-tight tracking-[-0.06em]">
                Mind for Innovation.
                <br />
                A Passion for Development.
              </h2>

              <p className="mt-6 text-sm leading-7 opacity-70">
                B.Tech Artificial Intelligence & Data Science student
                with a foundation in Java, Spring Boot, REST APIs,
                and full-stack development.
              </p>

              <div className="mt-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-widest opacity-60">
                <span>Scroll to explore</span>
                <span>↓</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section
          id="about"
          className="border-t border-current/15 px-6 py-24 sm:px-10 lg:px-16"
        >
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p
                className={`text-xs font-semibold uppercase tracking-[0.2em] ${muted}`}
              >
                01 / About me
              </p>
            </div>

            <div>
              <h2 className="display-font max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.07em] sm:text-6xl">
                Curious by nature. Building through practice.
              </h2>

              <p
                className={`mt-8 max-w-2xl text-base leading-8 ${muted}`}
              >
                I'm a B.Tech student in Artificial Intelligence &
                Data Science at Arunachala College of Engineering
                for Women. I am focused on Java Full Stack Development
                and enjoy creating practical software solutions through
                AI, backend engineering, frontend development and
                database design.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                <div className={`border-t ${border} pt-4`}>
                  <p className="text-3xl font-semibold">8.78</p>
                  <p
                    className={`mt-1 text-xs uppercase tracking-widest ${muted}`}
                  >
                    CGPA / 10
                  </p>
                </div>

                <div className={`border-t ${border} pt-4`}>
                  <p className="text-3xl font-semibold">2027</p>
                  <p
                    className={`mt-1 text-xs uppercase tracking-widest ${muted}`}
                  >
                    Graduation target
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORKS SECTION */}
        <section
          id="works"
          className={`${
            dark ? 'bg-[#242424]' : 'bg-[#1a1a1a]'
          } px-6 py-24 text-white sm:px-10 lg:px-16`}
        >
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                02 / Selected works
              </p>

              <h2 className="display-font mt-5 text-5xl font-semibold tracking-[-0.08em] sm:text-7xl">
                Ideas into
                <br />
                reality.
              </h2>
            </div>

            <span className="text-3xl">↘</span>
          </div>

          <div className="mt-16 space-y-4">
            {projects.map((project) => (
              <article
                key={project.number}
                className="lift border-t border-white/20 py-7"
              >
                <div className="grid gap-5 lg:grid-cols-[80px_1fr_1fr] lg:items-start">
                  <span className="text-xs text-neutral-500">
                    {project.number}
                  </span>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                      {project.type}
                    </p>

                    <h3 className="display-font mt-3 text-3xl font-semibold tracking-[-0.06em] sm:text-4xl">
                      {project.title}
                    </h3>
                  </div>

                  <div>
                    <p className="text-sm leading-7 text-neutral-300">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-wider text-neutral-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section
          id="experience"
          className="px-6 py-24 sm:px-10 lg:px-16"
        >
          <p
            className={`text-xs font-semibold uppercase tracking-[0.2em] ${muted}`}
          >
            03 / Experience
          </p>

          <h2 className="display-font mt-5 text-5xl font-semibold tracking-[-0.08em] sm:text-7xl">
            The journey
            <br />
            so far.
          </h2>

          <div className="mt-16 space-y-8">
            {[
              [
                '2026',
                'ACTE Technologies',
                'Java Full Stack Developer Intern',
                'Worked with Java, Spring Boot, React.js, MySQL, REST APIs, Git/GitHub, debugging and deployment across the SDLC.',
              ],
              [
                '2025',
                'Brassy Academy & Consulting',
                'Data Science Intern',
                'Developed and tested Python-based software modules and data pipelines.',
              ],
              [
                '2025',
                'AK Infopark',
                'Business Analytics Intern',
                'Supported business solution development and data-driven decision-making.',
              ],
            ].map(([year, company, role, description]) => (
              <div
                key={company}
                className={`grid gap-3 border-t ${border} pt-5 lg:grid-cols-[100px_1fr_1fr]`}
              >
                <span className={`text-sm ${muted}`}>{year}</span>

                <div>
                  <h3 className="font-semibold">{company}</h3>

                  <p
                    className={`mt-1 text-xs uppercase tracking-widest ${muted}`}
                  >
                    {role}
                  </p>
                </div>

                <p className={`text-sm leading-7 ${muted}`}>
                  {description}
                </p>
              </div>
            ))}
          </div>

          {/* ACHIEVEMENTS */}
          <div className="mt-20">
            <p
              className={`text-xs font-semibold uppercase tracking-[0.2em] ${muted}`}
            >
              Achievements
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className={`border ${border} p-5`}>
                <p className="display-font text-4xl">01</p>

                <p className="mt-3 font-semibold">
                  Pitch Fest Winner
                </p>

                <p className={`mt-1 text-xs ${muted}`}>
                  Thiran 2K25
                </p>
              </div>

              <div className={`border ${border} p-5`}>
                <p className="display-font text-4xl">01</p>

                <p className="mt-3 font-semibold">
                  WITS Hackathon Winner
                </p>

                <p className={`mt-1 text-xs ${muted}`}>
                  2025
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section
          id="skills"
          className={`${
            dark
              ? 'bg-[#f4f4ef] text-black'
              : 'bg-white text-black'
          } px-6 py-24 sm:px-10 lg:px-16`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            04 / Expertise
          </p>

          <h2 className="display-font mt-5 text-5xl font-semibold tracking-[-0.08em] sm:text-7xl">
            Tools I
            <br />
            work with.
          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="border-b border-black/15 pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  {category}
                </h3>

                <ul className="mt-5 space-y-3">
                  {items.map((skill) => (
                    <li
                      key={skill}
                      className="display-font text-xl tracking-[-0.04em]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="px-6 py-24 sm:px-10 lg:px-16"
        >
          <p
            className={`text-xs font-semibold uppercase tracking-[0.2em] ${muted}`}
          >
            05 / Contact
          </p>

          <h2 className="display-font mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.08em] sm:text-8xl">
            Let's build
            <br />
            something.
          </h2>

          <p className={`mt-8 max-w-lg text-sm leading-7 ${muted}`}>
            Excited to connect, collaborate, and contribute to meaningful
            projects while growing as a Java Full Stack Developer. If you
            have an idea, an opportunity, or a project in mind, I'd love
            to work with you and turn possibilities into reality.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="mailto:mthijolsheril@gmail.com"
              className={`rounded-full border ${border} px-5 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black`}
            >
              Email Me ↗
            </a>

            <a
              href="https://www.linkedin.com/in/thijol-meri-m-26142630a"
              target="_blank"
              rel="noreferrer"
              className={`rounded-full border ${border} px-5 py-3 text-xs font-semibold uppercase tracking-widest ${muted}`}
            >
              LinkedIn ↗
            </a>
          </div>

          {/* FOOTER */}
          <footer
            className={`mt-24 flex flex-col justify-between gap-4 border-t ${border} pt-5 text-[10px] uppercase tracking-[0.16em] sm:flex-row`}
          >
            <span>
              © {new Date().getFullYear()} Thijol Meri M
            </span>

            <span>Built with React + Vite</span>
          </footer>
        </section>
      </div>
    </main>
  )
}

export default App