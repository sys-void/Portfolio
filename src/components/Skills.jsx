import {
  ArrowUpRight,
  Code2,
  Database,
  Terminal,
  Globe,
} from "lucide-react";

const skills = [
  "Python",
  "JavaScript",
  "React",
  "Django",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "MariaDB",
  "Git",
  "Linux",
];

function Skills() {
  return (
    <section className="section-container skills-section" id="skills">
      <div className="section-heading">
        <span className="section-number">02 / EXPERTISE</span>
        <h2>Tools of my trade.</h2>
      </div>

      <div className="skills-intro">
        <p>
          Technologies and tools I use while learning and building
          software.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-item" key={skill}>
            <span className="skill-index">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span>{skill}</span>

            <ArrowUpRight size={16} />
          </div>
        ))}
      </div>

      <div className="tool-categories">
        <div>
          <Code2 />
          <span>Development</span>
        </div>

        <div>
          <Database />
          <span>Databases</span>
        </div>

        <div>
          <Terminal />
          <span>Tools & Systems</span>
        </div>

        <div>
          <Globe />
          <span>Web Technologies</span>
        </div>
      </div>
    </section>
  );
}

export default Skills;