import { ArrowUpRight, MapPin } from "lucide-react";
import profile from "../assets/profile.webp";

function Hero() {
  return (
    <section className="hero section-container" id="home">
      <div className="hero-content">
        <div className="availability">
          <span className="status-dot"></span>
          Available for opportunities
        </div>

        <p className="eyebrow">HELLO, I'M</p>

        <h1>
          Prashant
          <br />
          <span>Chapagain.</span>
        </h1>

        <p className="hero-description">
          A BCA student and aspiring software developer interested in
          building meaningful digital experiences and solving real-world
          problems through technology.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="button-primary">
            Explore my work <ArrowUpRight size={17} />
          </a>

          <a href="#contact" className="button-secondary">
            Get in touch
          </a>
        </div>


        <div className="hero-location">
          <MapPin size={15} />
          Nepal
        </div>
      </div>

      <div className="hero-side">
        <div className="hero-image">
            <img src={profile} alt="Prashant Chapagain" />
        </div>

        <p>DEVELOPER · STUDENT · CREATOR</p>
        <span className="hero-side-line"></span>
        <span className="hero-side-year">EST. 2026</span>

      </div>



    </section>
  );
}

export default Hero;