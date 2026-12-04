import { useState } from 'react';
import { projects } from '../data.js';
import ProjectCard from '../components/ProjectCard.jsx';

// every technology that appears in at least one project
const TECH = ['All', ...[...new Set(projects.flatMap((p) => p.tech))].sort()];

function Projects() {
  const [tech, setTech] = useState('All');
  const shown = projects.filter((p) => tech === 'All' || p.tech.includes(tech));

  return (
    <>
      <h1>My <span className="marker">projects</span></h1>
      <div className="filters" role="group" aria-label="Filter by technology">
        {TECH.map((t) => (
          <button key={t} type="button" aria-pressed={t === tech} onClick={() => setTech(t)}>{t}</button>
        ))}
      </div>
      <p className="muted" role="status">Showing {shown.length} of {projects.length} projects</p>
      <ul className="grid">
        {shown.map((p) => <ProjectCard key={p.id} project={p} />)}
      </ul>
    </>
  );
}

export default Projects;
