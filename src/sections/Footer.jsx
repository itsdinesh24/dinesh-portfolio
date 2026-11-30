import { motion } from "framer-motion";
import { ArrowUp, Heart, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            D<span>.</span>
          </a>

          <p>
            Building digital experiences with creativity,
            passion and modern technology.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h3>Let's Connect</h3>

          <a href="mailto:alwaysdinesh24@gmail.com">
            <Mail size={17} />
            alwaysdinesh24@gmail.com
          </a>
        </div>

      </div>

      {/* BOTTOM FOOTER */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Dinesh.
          All Rights Reserved.
        </p>

        <p className="footer-credit">
          Designed with <Heart size={15} /> and passion.
        </p>

        <a href="#home" className="back-to-top">
          <ArrowUp size={20} />
        </a>

      </div>

    </footer>
  );
}

export default Footer;