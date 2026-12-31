import { ArrowUpRight } from "lucide-react";

function About() {
  return (
    <section className="section-container about-section" id="about">
      <div className="section-heading">
        <span className="section-number">01 / ABOUT</span>
        <h2>A little about me.</h2>
      </div>

      <div className="about-grid">
        <div>
          <p className="about-lead">
            I enjoy turning ideas into functional and useful softwares.
          </p>
        </div>

        <div className="about-details">
          <p>
            I'm currently pursuing a Bachelor of Computer Applications
            (BCA). My interests include web development, software
            engineering, databases and Linux.
          </p>

          <p>
            I enjoy learning how things work behind the scenes, exploring
            new technologies and developing practical applications.
            ProjectTrack is one of my academic projects.
          </p>

          <a href="#contact" className="text-link">
            Let's connect <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;