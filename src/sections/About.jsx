import { motion } from "framer-motion";

function About() {
  return (
    <section className="about-section" id="about">

      {/* SECTION HEADING */}
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label">GET TO KNOW ME</span>

        <h2>
          About <span>Me.</span>
        </h2>

        <p>
          A little introduction about my journey and passion for development.
        </p>
      </motion.div>


      {/* ABOUT CONTENT */}
      <div className="about-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <h3>
            Turning Ideas Into
            <br />
            <span>Digital Experiences.</span>
          </h3>

          <p>
            Hello! I'm Dinesh, a Full-Stack .NET Developer
            passionate about building modern, user-friendly
            and reliable web applications.
          </p>

          <p>
            I have completed my Bachelor of Computer Applications
            (BCA) at Don Bosco College and completed Full-Stack
            .NET training, where I developed practical experience
            in frontend and backend technologies.
          </p>

          <p>
            I enjoy working with C#, ASP.NET, SQL Server,
            React and modern web technologies. I love learning
            new concepts, solving problems and transforming
            ideas into functional applications.
          </p>

          <div className="about-tags">

            <span>C# & .NET</span>
            <span>ASP.NET</span>
            <span>SQL Server</span>
            <span>React.js</span>

          </div>

        </motion.div>


        {/* RIGHT PROFILE CARD */}
        <motion.div
          className="about-card"
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <div className="about-card-glow"></div>

          <div className="profile-symbol">
            D<span>.</span>
          </div>

          <h3>Dinesh</h3>

          <p className="profile-role">
            Full-Stack .NET Developer
          </p>

          <div className="profile-divider"></div>

          <div className="profile-detail">
            <span>EDUCATION</span>
            <strong>Bachelor of Computer Applications</strong>
          </div>

          <div className="profile-detail">
            <span>SPECIALIZATION</span>
            <strong>Full-Stack .NET Development</strong>
          </div>

          <div className="profile-detail">
            <span>CORE TECHNOLOGY</span>
            <strong>C# · ASP.NET · SQL Server</strong>
          </div>

          <div className="profile-detail">
            <span>FRONTEND</span>
            <strong>HTML · CSS · JavaScript · React</strong>
          </div>

          <div className="profile-footer">
            <span className="profile-status"></span>
            Passionate About Building
          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default About;