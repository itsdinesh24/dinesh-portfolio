import { motion } from "framer-motion";

import {
  Mail,
  ArrowUpRight,
  Code2,
  Sparkles,
  Download,
} from "lucide-react";

import ParticleBackground from "./components/ParticleBackground";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import "./App.css";

function App() {
  return (
    <div className="portfolio">
    <ParticleBackground />
      {/* NAVBAR */}
      <nav className="navbar">

        <a href="#home" className="logo">
          D<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={16} />
        </a>

      </nav>


      {/* HERO SECTION */}
      <section className="hero" id="home">

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="status-dot"></span>
            Available for Opportunities
          </motion.div>


          <motion.p
            className="intro-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            HELLO, I'M DINESH
          </motion.p>


          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Building Digital
            <br />
            Experiences That
            <br />
            <span>Make an Impact.</span>
          </motion.h1>


          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            I'm a Full-Stack .NET Developer passionate about
            building modern web applications, solving problems
            and turning ideas into reality.
          </motion.p>


          {/* BUTTONS */}
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >

            <a href="#projects" className="primary-button">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              <Mail size={18} />
              Contact Me
            </a>

            <a
  href="/resume/Dinesh_Resume.pdf"
  download="Dinesh_Resume.pdf"
  className="secondary-button"
>
  <Download size={18} /> Download Resume
</a>

          </motion.div>


          {/* SOCIAL LINKS */}
          <motion.div
            className="social-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >

            <a href="#contact" aria-label="GitHub">
              GH
            </a>

            <a href="#contact" aria-label="LinkedIn">
              in
            </a>

            <a href="#contact" aria-label="Email">
              <Mail size={20} />
            </a>

          </motion.div>

        </div>


        {/* RIGHT SIDE VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="visual-glow"></div>


          {/* CODE CARD */}
          <div className="code-card">

            <div className="code-header">

              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>developer.cs</span>

            </div>


            <div className="code-content">

              <p>
                <span className="code-purple">
                  public class
                </span>{" "}
                <span className="code-green">
                  Developer
                </span>
              </p>

              <p>{"{"}</p>

              <p className="indent">
                <span className="code-purple">
                  public string
                </span>{" "}
                Name =
              </p>

              <p className="indent code-yellow">
                "Dinesh";
              </p>

              <p className="indent">
                <span className="code-purple">
                  public string
                </span>{" "}
                Role =
              </p>

              <p className="indent code-yellow">
                "Full-Stack .NET Developer";
              </p>

              <p className="indent">
                <span className="code-purple">
                  public string
                </span>{" "}
                Passion =
              </p>

              <p className="indent code-yellow">
                "Building Great Things";
              </p>

              <p>{"}"}</p>

            </div>


            {/* CODE FOOTER */}
            <div className="code-footer">

              <Code2 size={16} />

              <span>
                Always learning. Always building.
              </span>

              <Sparkles size={16} />

            </div>

          </div>


          {/* FLOATING BADGE 1 */}
          <motion.div
            className="floating-badge badge-one"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity
            }}
          >

            <Code2 size={18} />

            <span>C# & .NET</span>

          </motion.div>


          {/* FLOATING BADGE 2 */}
          <motion.div
            className="floating-badge badge-two"
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity
            }}
          >

            <Sparkles size={18} />

            <span>Creative Developer</span>

          </motion.div>

        </motion.div>


        {/* SCROLL INDICATOR */}
        <div className="hero-bottom">

          <span>SCROLL TO EXPLORE</span>

          <div className="scroll-line"></div>

        </div>

            </section>

      <About />
      <Skills />
      <Projects />
      <Contact />
        <Footer />

    </div>
  );
}

export default App;