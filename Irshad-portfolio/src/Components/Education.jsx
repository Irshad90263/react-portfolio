import { useEffect, useRef, useState } from "react";

const educationData = [
  {
    degree: "High School",
    institute: "Your High School Name",
    year: "2019 - 2021",
    description: "Completed High School with good academic performance, focusing on Science and Mathematics."
  },
  {
    degree: "Intermediate",
    institute: "Your Intermediate College Name",
    year: "2021 - 2023",
    description: "Completed Intermediate with focus on Computer Science and Mathematics."
  },
  {
    degree: "Diploma",
    institute: "Your Diploma College Name",
    year: "2023 - 2025",
    description: "Pursuing Diploma in Web Development / MERN Stack / Computer Applications."
  },
];

const Education = () => {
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
    <section
      id="education"
      ref={sectionRef}
      className="bg-gray-950 text-white py-20 px-6 sm:px-12 lg:px-24"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-12 text-center
                       bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
                       bg-clip-text text-transparent animate-float">
          Education
        </h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className={`bg-gray-800 p-6 rounded-xl shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl
                          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${idx * 200}ms` }}
            >
              <h3 className="text-xl font-semibold text-blue-400 mb-1">{edu.degree}</h3>
              <p className="text-gray-300 font-medium mb-2">{edu.institute} | {edu.year}</p>
              <p className="text-gray-300 text-sm">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
