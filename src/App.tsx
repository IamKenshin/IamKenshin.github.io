import { useState } from 'react';
import { ChatWidget } from './components/ChatWidget';
import { ContactModal } from './components/ContactModal';
import { Experience } from './components/Experience';
import { education, jobs, profile, projects, skills } from './data/resume';

const SECTIONS = ['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'];

export default function App() {
  const [formOpen, setFormOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const openForm = () => { setChatOpen(false); setFormOpen(true); };

  const links = (
    <>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
    </>
  );

  return (
    <>
      <div className="page">
        <header className="sidebar">
          {profile.photo && <img className="photo" src={profile.photo} alt={profile.name} />}
          <h1>{profile.name}</h1>
          <p className="title">{profile.title}</p>
          <div className="links">
            <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div>{links}</div>
          </div>
          <button type="button" className="primary" aria-haspopup="dialog" onClick={openForm}>Get in touch</button>
          <nav aria-label="Sections">
            {SECTIONS.map((s) => <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>)}
          </nav>
        </header>

        <main>
          <section id="about">
            <p className="headline">{profile.headline}</p>
            <p className="summary">{profile.summary}</p>
          </section>

          <Experience jobs={jobs} />

          <section id="projects">
            <h2>Selected projects</h2>
            <div className="cards">
              {projects.map((p) => (
                <article className="card" key={p.name}>
                  {p.image && <img src={p.image} alt="" />}
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <p className="tools">{p.tools}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="skills">
            <h2>Skills</h2>
            {skills.map((s) => (
              <div className="skill-group" key={s.group}>
                <h3>{s.group}</h3>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </section>

          <section id="education">
            <h2>Education</h2>
            <div>
              {education.map((e) => (
                <div className="school" key={e.title}>
                  <h3>{e.title}</h3>
                  <p>{e.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="contact">
            <h2>Let’s talk</h2>
            <div>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              {links}
            </div>
          </section>
        </main>
      </div>

      <ChatWidget open={chatOpen} onToggle={setChatOpen} />
      {formOpen && <ContactModal onClose={() => setFormOpen(false)} />}
    </>
  );
}
