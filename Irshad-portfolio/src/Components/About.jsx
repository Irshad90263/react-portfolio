import { useEffect, useRef, useState } from "react";
import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiGithub,
} from "react-icons/si";

const skills = [
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400 w-8 h-8" /> },
  { name: "React.js", icon: <SiReact className="text-blue-400 w-8 h-8" /> },
  { name: "Node.js", icon: <SiNodedotjs className="text-green-500 w-8 h-8" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-300 w-8 h-8" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-400 w-8 h-8" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400 w-8 h-8" /> },
  { name: "GitHub", icon: <SiGithub className="text-white w-8 h-8" /> },
];

const About = () => {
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
      id="about"
      className="relative bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white py-20 px-6 sm:px-12 lg:px-24"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-stretch">
        
        {/* Left: About Text */}
        <div
          className={`space-y-6 transform transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            About <span className="text-blue-400">Me</span>
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            I’m <span className="text-blue-300 font-semibold">Irshad</span>, a
            passionate{" "}
            <span className="text-blue-300 font-semibold">MERN Stack Developer</span>{" "}
            with strong knowledge in{" "}
            <span className="text-blue-300 font-semibold">JavaScript</span> and{" "}
            <span className="text-blue-300 font-semibold">React.js</span>.  
            I enjoy creating efficient, scalable, and visually appealing
            applications that solve real-world problems.
          </p>

          <p className="text-lg text-gray-400 leading-relaxed">
            With a solid understanding of both frontend and backend, I can build
            complete web apps from scratch. I focus on writing clean code,
            following best practices, and continuously improving my skills.
          </p>
        </div>

        {/* Right: Skills Grid */}
        <div
          className={`transform transition-all duration-1000 delay-200 flex flex-col justify-center ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h3 className="text-2xl font-semibold mb-6 text-blue-400">Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {skills.map((skill, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300"
              >
                {skill.icon}
                <span className="mt-3 text-sm font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
