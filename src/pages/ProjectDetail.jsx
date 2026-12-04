import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { projects } from '../data.js';
import NotFound from './NotFound.jsx';

// /projects/:id — the id comes from the address with useParams.
function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const project = projects.find((p) => p.id === id);

  if (!project) return <NotFound />;

  function goBack() {
    // "default" means this page was opened directly, so there is nothing of ours to go back to
    if (location.key === 'default') navigate('/projects');
    else navigate(-1);
  }

  return (
    <article>
      <button type="button" className="ghost" onClick={goBack}>← Back</button>
      <p className="eyebrow">{project.kind} · {project.period}</p>
      <h1>{project.title}</h1>
      <p className="lead">{project.summary}</p>
      <h2>Highlights</h2>
      <ul className="points">
        {project.points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <h2>Tech stack</h2>
      <ul className="chips big">
        {project.stack.map((s) => <li key={s}>{s}</li>)}
      </ul>
      <div className="actions">
        {project.links.map((l) => (
          <a key={l.url} className="button" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
        ))}
        <Link to="/projects" className="button ghost">All projects</Link>
      </div>
    </article>
  );
}

export default ProjectDetail;
