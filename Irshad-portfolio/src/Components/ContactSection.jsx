import { useRef, useState, useEffect } from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Contact = () => {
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
      id="contact"
      ref={sectionRef}
      className="bg-gray-950 text-white py-20 px-6 sm:px-12 lg:px-24"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-4xl sm:text-5xl font-extrabold mb-12 text-center
                      bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
                      bg-clip-text text-transparent
                      animate-float`}
        >
          Contact Me
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Contact Info */}
          <div
            className={`space-y-6 transform transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <p className="text-gray-300 text-lg">
              I’m open for new opportunities, freelance projects, or just to connect. Feel free to reach out!
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-300">
                <FiMail className="w-5 h-5 text-blue-400" />
                <a href="mailto:iali7812367@gmail.com"><span>iali7812367@gmail.com</span></a>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <FiPhone className="w-5 h-5 text-blue-400" />
                <span>+91 9026354374</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <FiMapPin className="w-5 h-5 text-blue-400" />
                <span>India</span>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <form className="space-y-4 bg-gray-800 p-8 rounded-xl shadow-lg">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your Name"
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                <textarea
                  rows={5}
                  id="message"
                  placeholder="Your Message"
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-lg font-bold transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
