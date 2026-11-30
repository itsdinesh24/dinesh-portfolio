import { motion } from "framer-motion";

import {
  Mail,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";

function Contact() {
  return (
    <section className="contact-section" id="contact">

      {/* SECTION HEADING */}
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">LET'S CONNECT</span>

        <h2>
          Get In <span>Touch.</span>
        </h2>

        <p>
          Have an opportunity or a project in mind?
          I'd love to hear from you.
        </p>
      </motion.div>

      {/* CONTACT CARD */}
      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >

        <div className="contact-icon">
          <MessageCircle size={32} />
        </div>

        <h3>Let's Build Something Great Together.</h3>

        <p>
          I'm interested in developer opportunities and
          exciting projects. Feel free to reach out!
        </p>

        {/* CONTACT DETAILS */}
        <div className="contact-details">

          {/* EMAIL */}
          <div>
            <Mail size={20} />

            <a href="mailto:alwaysdinesh24@gmail.com">
              alwaysdinesh24@gmail.com
            </a>
          </div>

          {/* LINKEDIN */}
          <div>
            <span className="linkedin-icon">in</span>

            <a
              href="https://www.linkedin.com/in/dineshsivapatham"
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn
            </a>
          </div>

          {/* LOCATION */}
          <div>
            <MapPin size={20} />

            <span>Chennai, India</span>
          </div>

        </div>

        {/* CONTACT BUTTON */}
        <a
          href="mailto:alwaysdinesh24@gmail.com"
          className="contact-button"
        >
          Say Hello <Send size={18} />
        </a>

      </motion.div>

    </section>
  );
}

export default Contact;