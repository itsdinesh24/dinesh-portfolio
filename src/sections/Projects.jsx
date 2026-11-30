import { useState, useEffect } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  GraduationCap,
  Users,
  Monitor,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";


const projects = [

  // PROJECT 01 - EMPLOYEEOS

  {
    number: "01",
    title: "EmployeeOS",
    category: "Full-Stack Employee Management System",

    description:
      "A complete full-stack employee management application designed to simplify workforce administration. Features an interactive dashboard, employee management, department tracking, search functionality, backend API integration and database connectivity.",

    technologies: [
      "React.js",
      "JavaScript",
      "ASP.NET Core Web API",
      "C#",
      "SQL Server",
    ],

    icon: <Users />,

    images: [
      "/images/EmployeeOS_Dashboard.png",
      "/images/EmployeeOS_Employees.png",
      "/images/EmployeeOS_Departments.png",
    ],

    status: "Completed",
  },


  // PROJECT 02 - STUDENT WEB APPLICATION

  {
    number: "02",
    title: "Student Management Web App",
    category: "Full-Stack Web Application",

    description:
      "A web-based student management application featuring authentication, dashboard, student and course management, database integration and validation.",

    technologies: [
      "C#",
      "ASP.NET Web Forms",
      "SQL Server",
      "ADO.NET",
    ],

    icon: <Monitor />,

    images: [
      "/images/Student_Web_Dashboard.png",
      "/images/Student_Web_Students.png",
      "/images/Student_Web_Courses.png",
    ],

    status: "Completed",
  },


  // PROJECT 03 - STUDENT WINDOWS APPLICATION

  {
    number: "03",
    title: "Student Management System",
    category: "Windows Desktop Application",

    description:
      "A Windows Forms application to manage student records with SQL Server database integration, CRUD operations, validation and search functionality.",

    technologies: [
      "C#",
      "Windows Forms",
      "SQL Server",
      "ADO.NET",
    ],

    icon: <GraduationCap />,

    images: [
      "/images/Student_Windows_Dashboard.png",
      "/images/Student_Windows_Students.png",
      "/images/Student_Windows_Courses.png",
    ],

    status: "Completed",
  },

];


function Projects() {

  // LIGHTBOX STATE

  const [activeGallery, setActiveGallery] = useState(null);


  // OPEN IMAGE

  const openGallery = (images, index, title) => {

    setActiveGallery({
      images,
      index,
      title,
    });

  };


  // CLOSE IMAGE

  const closeGallery = () => {

    setActiveGallery(null);

  };


  // NEXT IMAGE

  const nextImage = () => {

    setActiveGallery((current) => ({

      ...current,

      index:
        (current.index + 1) % current.images.length,

    }));

  };


  // PREVIOUS IMAGE

  // KEYBOARD NAVIGATION

useEffect(() => {

  if (!activeGallery) return;

  const handleKeyDown = (event) => {

    if (event.key === "ArrowRight") {
      nextImage();
    }

    if (event.key === "ArrowLeft") {
      previousImage();
    }

    if (event.key === "Escape") {
      closeGallery();
    }

  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };

}, [activeGallery]);


  return (

    <section className="projects-section" id="projects">


      {/* SECTION HEADING */}

      <motion.div

        className="section-heading"

        initial={{ opacity: 0, y: 30 }}

        whileInView={{ opacity: 1, y: 0 }}

        viewport={{ once: true }}

      >

        <span className="section-label">
          WHAT I'VE BUILT
        </span>

        <h2>
          Featured <span>Projects.</span>
        </h2>

        <p>
          Some of the applications I've developed during my learning journey.
        </p>

      </motion.div>



      {/* PROJECT CARDS */}

      <div className="projects-grid">

        {projects.map((project, index) => (

          <motion.div

            className="project-card"

            key={project.number}

            initial={{ opacity: 0, y: 40 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}

            whileHover={{ y: -10 }}

          >


            {/* PROJECT TOP */}

            <div className="project-top">

              <span className="project-number">
                {project.number}
              </span>

              <div className="project-icon">
                {project.icon}
              </div>

            </div>



            {/* PROJECT IMAGE GALLERY */}

            <div className="project-gallery">

              {project.images.map((image, imageIndex) => (

                <div

                  className="project-gallery-image"

                  key={image}

                  onClick={() =>
                    openGallery(
                      project.images,
                      imageIndex,
                      project.title
                    )
                  }

                >

                  <img

                    src={image}

                    alt={`${project.title} screenshot ${imageIndex + 1}`}

                    loading="lazy"

                  />

                  <div className="image-view-overlay">
                    Click to View
                  </div>

                </div>

              ))}

            </div>



            {/* PROJECT DETAILS */}

            <span className="project-category">
              {project.category}
            </span>

            <h3>
              {project.title}
            </h3>

            <p className="project-description">
              {project.description}
            </p>



            {/* TECHNOLOGIES */}

            <div className="project-tech">

              {project.technologies.map((tech) => (

                <span key={tech}>
                  {tech}
                </span>

              ))}

            </div>



            {/* PROJECT FOOTER */}

            <div className="project-footer">

              <span className="project-status">

                <span></span>

                {project.status}

              </span>

              <ArrowUpRight size={20} />

            </div>


          </motion.div>

        ))}

      </div>



      {/* =================================
          IMAGE LIGHTBOX
      ================================= */}

      <AnimatePresence>

        {activeGallery && (

          <motion.div

            className="image-lightbox"

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            exit={{ opacity: 0 }}

            onClick={closeGallery}

          >


            {/* CLOSE BUTTON */}

            <button

              className="lightbox-close"

              onClick={closeGallery}

              aria-label="Close image viewer"

            >

              <X size={26} />

            </button>



            {/* PREVIOUS BUTTON */}

           <button
  type="button"
  className="lightbox-arrow lightbox-prev"

              onClick={(e) => {

                e.stopPropagation();

                previousImage();

              }}

              aria-label="Previous image"

            >

              <ChevronLeft size={32} />

            </button>



            {/* IMAGE CONTENT */}

            <motion.div

              className="lightbox-content"

              key={activeGallery.index}

              initial={{
                opacity: 0,
                scale: 0.95,
              }}

              animate={{
                opacity: 1,
                scale: 1,
              }}

              onClick={(e) => e.stopPropagation()}

            >

              <img

                src={activeGallery.images[activeGallery.index]}

                alt={`${activeGallery.title} preview`}

              />


              <div className="lightbox-caption">

                <h3>
                  {activeGallery.title}
                </h3>

                <span>

                  {activeGallery.index + 1}

                  {" / "}

                  {activeGallery.images.length}

                </span>

              </div>

            </motion.div>



            {/* NEXT BUTTON */}

            <button
  type="button"
  className="lightbox-arrow lightbox-next"

              onClick={(e) => {

                e.stopPropagation();

                nextImage();

              }}

              aria-label="Next image"

            >

              <ChevronRight size={32} />

            </button>


          </motion.div>

        )}

      </AnimatePresence>


    </section>

  );

}


export default Projects;