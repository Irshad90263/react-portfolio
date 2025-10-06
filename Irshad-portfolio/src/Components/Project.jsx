import { useEffect, useRef, useState } from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const projectsData = [
  {
    projectImage: "/images/thumbnail.jpg",
    title: "E-commerce Website",
    description:
      "A modern e-commerce platform with product listings, cart functionality, and secure checkout.",
    live: "#",
    github: "#",
  },
  {
    projectImage: "/images/project-2.png",
    title: "E-learning Platform",
    description:
      "An online learning platform with courses, quizzes, and progress tracking for students.",
    live: "#",
    github: "#",
  },
  {
    projectImage: "/images/project-3.png",
    title: "Project Management Tool",
    description:
      "A mid-level project management web app to manage tasks, teams, and deadlines efficiently.",
    live: "#",
    github: "#",
  },
];

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(sectionRef.current);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-gray-950 text-white py-20 px-6 sm:px-12 lg:px-24"
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
  <h2
    className="text-4xl sm:text-5xl font-extrabold inline-block relative animate-float
               bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
               bg-clip-text text-transparent"
  >
    My Projects
  </h2>
</div>


      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {projectsData.map((project, idx) => (
          <div
            key={idx}
            className={`group relative bg-gray-800 rounded-xl overflow-hidden shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl hover:-translate-y-2 opacity-0 ${
              isVisible ? "opacity-100 translate-y-0" : "translate-y-12"
            }`}
            style={{ transitionDelay: `${idx * 150}ms` }}
          >
            <div className="w-full h-56 sm:h-64 md:h-60 lg:h-56 bg-gray-700 flex items-center justify-center">
              <img src={project.projectImage} alt="" />
            </div>
            {/* Info */}
            <div className="p-6 flex flex-col justify-between h-40">
              <div>
                <h3 className="text-xl font-semibold text-blue-400 mb-2 group-hover:text-blue-300 transition duration-300">
                  <a href="https://irshadecommerce.netlify.app/" target="_blank">{project.title}</a>
                </h3>
                <p className="text-gray-300 text-sm">{project.description}</p>
              </div>
              <div className="mt-4 flex opacity-0 group-hover:opacity-100 transition duration-500">
  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-1 px-3 py-1 bg-gray-700 rounded-lg text-white text-sm hover:bg-gray-600"
  >
    <FiGithub /> GitHub
  </a>
</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
