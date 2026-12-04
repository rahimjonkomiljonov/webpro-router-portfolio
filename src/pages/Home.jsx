import { Link } from 'react-router-dom';
import { profile, projects } from '../data.js';

// Hero plus three numbers, all worked out from data.js.
function Home() {
  const technologies = new Set(projects.flatMap((p) => p.tech)).size;
  const years = new Date().getFullYear() - profile.startedStudying;
  const stats = [
    { value: projects.length, label: 'featured projects' },
    { value: technologies, label: 'technologies used in them' },
    { value: years, label: `years studying computer engineering (since ${profile.startedStudying})` },
  ];

  return (
    <>
      <section className="hero">
        <p className="eyebrow">{profile.role}</p>
        <h1>Hi, I’m <span className="marker">Rahimjon</span></h1>
        <p className="lead">{profile.bio}</p>
        <div className="actions">
          <Link to="/projects" className="button">See my projects</Link>
          <Link to="/contact" className="button ghost">Contact me</Link>
        </div>
      </section>
      <ul className="stats">
        {stats.map((s) => (
          <li key={s.label} className="card">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Home;
