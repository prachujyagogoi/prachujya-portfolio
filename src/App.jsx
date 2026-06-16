import { useEffect, useState } from "react";
import "./App.css";

const sections = ["Intro", "About", "Skills", "Work", "Leadership", "Contact"];

const skills = [
  "React Native",
  "React",
  "JavaScript",
  "Java",
  "Python",
  "C",
  "Firebase",
  "Expo",
  "Git & GitHub",
  "OOP",
  "DSA",
  "APIs",
  "Backend Development",
  "Database Basics",
];

const projects = [
  {
    title: "NorthEast Go",
    category: "Mobile Tourism Platform",
    description:
      "A React Native tourism app for North-East India featuring destinations, itineraries, weather, maps, nearby attractions, food suggestions, and favorites.",
    tech: ["React Native", "Expo", "Weather API", "Maps"],
  },
  {
    title: "Lachit Connect",
    category: "Hostel Community App",
    description:
      "A hostel-focused mobile app concept for notices, login, OTP verification, memories, user access, and communication inside Lachit Borphukan Boys’ Hostel.",
    tech: ["React Native", "Firebase", "OTP", "Backend Logic"],
  },
  {
    title: "Academic Project Experience",
    category: "Programming & Development Work",
    description:
      "A collection of academic programming work in C, Java, Python, and React, covering OOP, complexity analysis, collections, dashboards, file handling, and real problem-solving practice.",
    tech: ["C", "Java", "Python", "React"],
  },
];

function App() {
  const [activeSection, setActiveSection] = useState("Intro");

  useEffect(() => {
    const revealElements = document.querySelectorAll("[data-reveal]");
    const panels = document.querySelectorAll(".panel");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.28 }
    );

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.dataset.section);
          }
        });
      },
      { threshold: 0.55 }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
    panels.forEach((panel) => sectionObserver.observe(panel));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <main className="site-shell">
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>

      <nav className="navbar">
        <a href="#intro" className="brand">
          <span>PG</span>
          <p>Prachujya Gogoi</p>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <div className="section-indicator">
        {sections.map((section) => (
          <a
            href={`#${section.toLowerCase()}`}
            className={activeSection === section ? "active" : ""}
            key={section}
          >
            <p>{section}</p>
            <span></span>
          </a>
        ))}
      </div>

      <section id="intro" data-section="Intro" className="panel intro-panel">
        <div className="panel-content intro-grid">
          <div className="intro-copy">
            <p className="eyebrow" data-reveal>
              B.Tech CSE Student · Frontend · Backend · App Development
            </p>

            <h1 data-reveal>
              Designing useful digital products with clarity, code, and purpose.
            </h1>

            <p className="hero-text" data-reveal>
              I’m <strong>Prachujya Gogoi</strong>, a Computer Science student
              at Tezpur University. I build mobile and web projects, explore
              backend development, work with modern frontend tools, and solve
              real student-community problems through technology.
            </p>

            <div className="hero-actions" data-reveal>
              <a href="#work" className="button button-primary">
                Explore Work
              </a>
              <a href="#contact" className="button button-secondary">
                Contact Me
              </a>
            </div>
          </div>

          <aside className="signature-card" data-reveal>
            <div className="signature-top">
              <div>
                <p className="muted">Currently focused on</p>
                <h2>React Native · Backend Development · Product Thinking</h2>
              </div>
              <span className="status-dot"></span>
            </div>

            <div className="code-window">
              <div className="window-bar">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <pre>
                <code>{`const profile = {
  name: "Prachujya Gogoi",
  role: "CSE Student",
  builds: ["Apps", "Web UI", "Backend Logic"],
  mindset: "Learn. Build. Improve."
};`}</code>
              </pre>
            </div>

            <div className="metric-grid">
              <div>
                <h3>10+</h3>
                <p>Projects</p>
              </div>
              <div>
                <h3>5+</h3>
                <p>Stacks</p>
              </div>
            </div>
          </aside>
        </div>

        <a href="#about" className="scroll-cue">
          Scroll
          <span></span>
        </a>
      </section>

      <section id="about" data-section="About" className="panel about-panel">
        <div className="panel-content about-grid">
          <div data-reveal>
            <p className="section-kicker">About</p>
            <h2>Engineering student with a builder’s mindset.</h2>
          </div>

          <div className="about-content" data-reveal>
            <p>
              I am currently pursuing B.Tech in Computer Science and Engineering
              at Tezpur University. My interests include mobile app development,
              frontend engineering, backend development, database-driven
              systems, APIs, product design, full-stack systems, and management.
            </p>

            <p>
              I enjoy building practical projects that connect design,
              functionality, and real-world use. I am especially interested in
              learning how frontend interfaces, backend logic, authentication,
              databases, and APIs work together to create complete digital
              products.
            </p>

            <p>
              Outside academics, I actively work in hostel administration, event
              planning, sports coordination, budgeting, communication, and
              organizing student-level activities at Lachit Borphukan Boys’
              Hostel.
            </p>
          </div>
        </div>
      </section>

      <section id="skills" data-section="Skills" className="panel skills-panel">
        <div className="panel-content">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">Capabilities</p>
            <h2>Technical skills shaped by practical projects.</h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <span
                className="skill-pill"
                data-reveal
                style={{ transitionDelay: `${index * 55}ms` }}
                key={skill}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="work" data-section="Work" className="panel work-panel">
        <div className="panel-content">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">Selected Work</p>
            <h2>Projects with real academic and community relevance.</h2>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                className="project-card"
                data-reveal
                style={{ transitionDelay: `${index * 120}ms` }}
                key={project.title}
              >
                <span>0{index + 1}</span>
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <h4>{project.description}</h4>

                <div>
                  {project.tech.map((tech) => (
                    <small key={tech}>{tech}</small>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="leadership"
        data-section="Leadership"
        className="panel leadership-screen"
      >
        <div className="panel-content leadership-content" data-reveal>
          <p className="section-kicker">Leadership</p>
          <h2>Technology + execution + responsibility.</h2>
          <p>
            Through hostel administrative work at LBBH, I have handled public
            notices, team communication, sports activities, event coordination,
            budgeting discussions, and student-facing planning. This gives me a
            strong mix of technical, communication, and management exposure.
          </p>
        </div>
      </section>

      <section id="contact" data-section="Contact" className="panel contact-panel">
        <div className="panel-content contact-content">
          <p className="section-kicker" data-reveal>
            Contact
          </p>

          <h2 data-reveal>Let’s build something meaningful.</h2>

          <p data-reveal>
            Open to internships, collaborations, learning opportunities, backend
            learning opportunities, frontend projects, and full-stack project
            discussions.
          </p>

          <div className="contact-links" data-reveal>
            <a href="mailto:prachujyagogoi2006@gmail.com">
              <span>Email</span>
              <strong>prachujyagogoi2006@gmail.com</strong>
            </a>

            <a href="tel:+918638436896">
              <span>Mobile</span>
              <strong>8638436896</strong>
            </a>

            <a
              href="https://github.com/prachujyagogoi"
              target="_blank"
              rel="noreferrer"
            >
              <span>GitHub</span>
              <strong>prachujyagogoi</strong>
            </a>

            <a
              href="https://www.linkedin.com/in/prachujya-gogoi-84486b326"
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <strong>Prachujya Gogoi</strong>
            </a>
          </div>
        </div>

        <footer>
          <p>© 2026 Prachujya Gogoi</p>
          <p>Built with React · Designed with precision</p>
        </footer>
      </section>
    </main>
  );
}

export default App;