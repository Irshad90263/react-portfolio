import { useEffect, useRef, useState } from "react";

const experiences = [
  {
    role: "Summer Trainee (Python with Django)",
    company: "Techpile Pvt. Ltd., Lucknow",
    duration: "June 2025 - August 2025",
    description: "Completed summer training on Python with Django, learned web development, MVC architecture, REST APIs, and hands-on project experience."
  },
  {
    role: "MERN Stack Training",
    company: "Digicoders Pvt. Ltd.",
    duration: "Ongoing",
    description: "Currently learning full-stack development with MERN stack, including React, Node.js, Express, MongoDB, and hands-on projects."
  },
  {
    role: "Internship (MERN Stack Developer)",
    company: "Digicoders Pvt. Ltd.",
    duration: "Ongoing",
    description: "Currently interning as a MERN Stack developer, gaining practical experience in building full-stack applications and professional workflow."
  },
];

const Experience = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setVisible(true);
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
    <section id="experience" ref={sectionRef} className="bg-gray-950 text-white py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-12 text-center
                       bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
                       bg-clip-text text-transparent animate-float">
          Experience / Training
        </h2>

        {/* Timeline */}
        <div className="relative border-l-2 border-gray-700 ml-4 sm:ml-8">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`mb-10 pl-6 sm:pl-10 relative transform transition-all duration-1000
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${idx * 200}ms` }}
            >
              {/* Circle on timeline */}
              <span className="absolute -left-4 sm:-left-5 top-1 w-4 h-4 bg-blue-400 rounded-full border-2 border-gray-900"></span>

              <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-500">
                <h3 className="text-xl font-semibold text-blue-400 mb-1">{exp.role}</h3>
                <p className="text-gray-300 font-medium mb-2">{exp.company} | {exp.duration}</p>
                <p className="text-gray-300 text-sm">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
