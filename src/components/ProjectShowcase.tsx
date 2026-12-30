import { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import ProjectCard from './ProjectCard';
import type { Project } from '../data/projects';

type ProjectShowcaseProps = {
  projects: Project[];
};

/** A compact, manually controlled selector: no autoplay or extra dependencies. */
export default function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (projects.length === 0) return null;

  const activeProject = projects[activeIndex] ?? projects[0];
  const selectPrevious = () => setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
  const selectNext = () => setActiveIndex((index) => (index + 1) % projects.length);

  return (
    <div className="project-showcase" aria-label="Explore more software projects">
      <div className="showcase-heading">
        <div>
          <p className="showcase-label">MORE PROJECTS</p>
          <h3>Explore the work</h3>
          <p>Choose a project to see what I built and the technologies behind it.</p>
        </div>
        <div className="showcase-controls">
          <span className="showcase-count" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <button type="button" className="showcase-arrow" onClick={selectPrevious} aria-label="Previous project">
            <FiChevronLeft aria-hidden="true" size={19} />
          </button>
          <button type="button" className="showcase-arrow" onClick={selectNext} aria-label="Next project">
            <FiChevronRight aria-hidden="true" size={19} />
          </button>
        </div>
      </div>
      <div className="showcase-tabs" aria-label="Choose a project">
        {projects.map((project, index) => (
          <button
            type="button"
            key={project.id}
            className={`showcase-tab${index === activeIndex ? ' is-active' : ''}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          >
            {project.title}
          </button>
        ))}
      </div>
      <div className="showcase-card" key={activeProject.id}>
        <ProjectCard project={activeProject} />
      </div>
    </div>
  );
}