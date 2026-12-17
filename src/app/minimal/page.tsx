import { RESUME } from '@/lib/constants';
import './sample.css';

export default function MinimalSample() {
  return (
    <div className="minimal">
      <div className="hero-surface">
      <header className="site-header wrap">
        <a className="wordmark" href="#top">Ernest Ma <span className="mahjong-mark" aria-hidden="true">發</span></a>
        <nav aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <a className="nav-resume" href="/Ernest%20Ma%27s%20Resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
        </nav>
      </header>

      <div id="top" className="wrap">
        <section className="intro" aria-labelledby="intro-heading">
          <p className="intro-role">Software Engineer <span>·</span> San Jose, California</p>
          <h1 id="intro-heading">Hi, I’m Ernest.</h1>
          <p className="intro-copy">I like building things, from everyday software to hardware-focused projects.</p>
          <div className="intro-links">
            <a href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
            <a href="/Ernest%20Ma%27s%20Resume.pdf" target="_blank" rel="noreferrer">View resume <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <div className="hero-tile" aria-hidden="true"><span>發</span></div>
      </div>
      </div>

      <main className="wrap">
        <section id="experience" className="content-section">
          <div className="section-heading"><h2>Experience</h2><span>Where I’ve worked</span></div>
          <div className="experience-list">
            {RESUME.experience.map((job) => (
              <article className="experience-row" key={`${job.company}-${job.dates}`}>
                <div><h3>{job.company}</h3><p>{job.role}</p></div>
                <span>{job.dates}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="content-section">
          <div className="section-heading"><h2>Projects</h2><span>A few things I’ve built</span></div>
          <div className="project-list">
            {RESUME.projects.map((project) => (
              <article className="project" key={project.name}>
                <div><h3><a className="project-link" href={project.github} target="_blank" rel="noreferrer">{project.name} <span aria-hidden="true">↗</span><span className="sr-only"> (opens GitHub in a new tab)</span></a></h3><p className="project-tech">{project.tech}</p></div>
                <p>{project.bullets[0]}.</p>
              </article>
            ))}
          </div>
          <a className="text-link" href={`https://${RESUME.github}`} target="_blank" rel="noreferrer">Find me on GitHub <span aria-hidden="true">↗</span></a>
        </section>

        <section id="skills" className="content-section skills-section">
          <div className="section-heading"><h2>Skills</h2></div>
          <div className="skills-list">
            {Object.entries(RESUME.skills).map(([category, skills]) => (
              <div className="skill-row" key={category}>
                <h3>{category}</h3>
                <p>{skills.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="content-section contact-section">
          <div className="section-heading"><h2>Let’s connect.</h2></div>
          <div className="contact-links">
            <a href={`mailto:${RESUME.email}`}>Email ↗</a>
            <a href={`https://${RESUME.linkedin}`} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={`https://${RESUME.github}`} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </section>
      </main>
      <footer className="wrap site-footer"><span>© {new Date().getFullYear()} Ernest Ma</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
