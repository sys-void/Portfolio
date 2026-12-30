import { ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer section-container">
      <a href="#home" className="logo">
        PC<span>.</span>
      </a>

      <p>Designed & built with care by Prashant Chapagain.</p>

      <div className="social-links">
        <a
          href="https://github.com/sys-void"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/prasanna-chapagain-57a191249/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>

        <a href="#home" aria-label="Back to top">
          <ExternalLink />
        </a>
      </div>

      <span className="copyright">© 2026</span>
    </footer>
  );
}

export default Footer;