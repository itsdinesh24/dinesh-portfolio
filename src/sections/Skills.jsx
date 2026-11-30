import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Database,
  Palette,
  Terminal,
  GitBranch,
  Layers,
  Server,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming",
    icon: <Code2 />,
    skills: ["C#", "JavaScript", "Java"],
  },
  {
    title: "Frontend Development",
    icon: <Globe />,
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: <Server />,
    skills: ["ASP.NET", "ASP.NET Web Forms", "ADO.NET"],
  },
  {
    title: "Database",
    icon: <Database />,
    skills: ["SQL Server", "MySQL", "Stored Procedures"],
  },
  {
    title: "Tools & Platforms",
    icon: <Terminal />,
    skills: ["Visual Studio", "VS Code", "Git", "GitHub"],
  },
  {
    title: "Development Concepts",
    icon: <Layers />,
    skills: ["OOP", "CRUD Operations", "REST API Fundamentals"],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">MY TECHNICAL EXPERTISE</span>
        <h2>Skills & <span>Technologies.</span></h2>
        <p>Technologies and tools I use to bring ideas to life.</p>
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-card"
            key={group.title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <div className="skill-icon">{group.icon}</div>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;