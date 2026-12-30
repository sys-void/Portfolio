
import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section className="section-container contact-section" id="contact">
      <span className="section-number">04 / GET IN TOUCH</span>

      <h2>
        Have an idea?
        <br />
        <span>Let's talk.</span>
      </h2>

      <p>
        Whether you have a project in mind, an opportunity to share,
        or simply want to connect, my inbox is always open.
      </p>

      <a
        href="mailto:prasannachapagain86@example.com"
        className="button-primary"
      >
        <Mail size={17} />
        Send me an email
        <ArrowUpRight size={17} />
      </a>

      <div className="contact-socials">
        <span>FIND ME ELSEWHERE</span>

        <div className="social-links">
          <a
            href="https://github.com/sys-void/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={19} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/prasanna-chapagain-57a191249/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={19} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
