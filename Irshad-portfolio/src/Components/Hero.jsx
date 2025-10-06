import { useEffect, useState } from "react";

const roles = ["Full Stack Developer", "JavaScript Developer", "React Developer"];

const Hero = () => {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(150);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let typingInterval;

    if (isDeleting) {
      typingInterval = setTimeout(() => {
        setText(currentRole.substring(0, text.length - 1));
        setSpeed(80);
      }, speed);
    } else {
      typingInterval = setTimeout(() => {
        setText(currentRole.substring(0, text.length + 1));
        setSpeed(150);
      }, speed);
    }

    if (!isDeleting && text === currentRole) {
      setTimeout(() => setIsDeleting(true), 1200);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(typingInterval);
  }, [text, isDeleting, roleIndex]);

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 flex flex-col lg:flex-row items-center justify-between px-6 sm:px-12 lg:px-24 relative overflow-hidden text-white">
      
      {/* Left Content */}
      <div className="z-20 text-center lg:text-left mt-20 lg:mt-0 max-w-2xl">
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6 opacity-0 animate-heroSectionFadeInUp"
          style={{ animationDelay: "0.6s" }}
        >
          Hi, I’m{" "}
          <span className="text-blue-400">Irshad</span>
          <br />
          <span className="text-gray-200">{text}</span>
          <span className="border-r-2 border-blue-400 animate-blink ml-1"></span>
        </h1>

        {/* Professional Intro */}
        <p
          className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed opacity-0 animate-heroSectionFadeInUp"
          style={{ animationDelay: "1.2s" }}
        >
          A passionate <span className="text-blue-400 font-semibold">MERN Stack Developer</span> 
          with strong expertise in <span className="text-blue-300 font-semibold">JavaScript </span> 
           and <span className="text-blue-300 font-semibold">React.js</span>.  
          Focused on building clean, scalable and high-performance web applications.
        </p>
      </div>

      {/* my profile picture */}
      <div
  className="relative w-full lg:w-1/2 mt-12 lg:mt-0 flex justify-center opacity-0 animate-heroSectionFadeIn"
  style={{ animationDelay: "2.4s" }}
>
  <div className="w-[250px] sm:w-[300px] md:w-[400px] lg:w-[500px] h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px] rounded-full overflow-hidden shadow-[0_0_10px_0_rgba(6,182,212,0.5)] flex items-center justify-center">
    <img
      src="/images/me.jpg"
      alt="Didn't load image"
      className="w-full h-full  object-center drop-shadow-lg"
    />
  </div>
</div>

    </section>
  );
};

export default Hero;
