
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "Simple Notepad",
    category: "Python App",
    description:
      "It's a Notepad like similar project made with python and its library Tkinter with simple GUI.",
    technologies: ["Python"],
    github: "https://github.com/sys-void/Python-Notepad.git",
    demo: "https://github.com/sys-void/Python-Notepad.git",
    status: "Completed",
  },
  {
    number: "02",
    title: "Personal Portfolio",
    category: "FRONTEND DEVELOPMENT",
    description:
      "A personal portfolio website designed to showcase my projects, technical skills and journey as an aspiring software developer.",
    technologies: ["React", "JavaScript", "CSS"],
    github: "https://github.com/sys-void/Portfolio.git",
    demo: "https://github.com/sys-void/Portfolio.git",
    status: "Completed",
  },

  {
    number: "03",
    title: "Project Track",
    category: "Frontend, Backend and Database",
    description:
      "An academic project management platform built with Django and MariaDB for managing student projects, submissions, progress tracking, feedback, and evaluations.",
    technologies: ["Python-Django, MariaDb, DBeaver, Argon2"],
    github: "https://github.com/sys-void/Project-Track.git",
    demo: "https://github.com/sys-void/Project-Track.git",
    status: "Completed",
  },

  {
    number: "04",
    title: "Future Projects",
    category: "EXPLORING NEW IDEAS",
    description:
      "New ideas are always in progress. I'm continuously learning, experimenting with technologies and working on projects to improve my development skills.",
    technologies: ["Coming Soon"],
    github: "https://github.com/sys-void",
    demo: null,
    status: "Coming Soon",
  },
];

function Projects() {
  return (
    <section className="section-container projects-section" id="projects">
      <div className="section-heading">
        <span className="section-number">03 / SELECTED WORK</span>
        <h2>Things I've built.</h2>
      </div>

      <div className="projects-intro">
        <p>
          A selection of projects that reflect my learning, curiosity and
          development journey.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>

            <div className="project-info">
              <div className="project-meta">
                <span className="project-category">
                  {project.category}
                </span>

                <span className="project-status">
                  <span className="status-dot"></span>
                  {project.status}
                </span>
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {(project.github || project.demo) && (
                <div className="project-actions">
                  {project.github && (
                    <a
                      href={project.github}
                      className="project-action"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaGithub size={16} />
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      className="project-action"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              )}
            </div>

            <span className="project-link-icon">
              <ArrowUpRight size={22} />
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
