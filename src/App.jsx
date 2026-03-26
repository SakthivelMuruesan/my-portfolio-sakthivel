// [file name]: image.png
// [file content begin]
// SAKTHIVEL MURUGESAN

// Aspiring Frontend/UI Developer |MCA Student

// sakthivelmurugesan3931@gmail.com

// Download Resume
// [file content end]

import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaCloud, FaDatabase, FaTools, FaStar, FaRocket, FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

// Import your local images
import ProfilePhoto from '../src/assets/profile-photo.png';
import TurfArenaImage from '../src/assets/turf-arena.jpg';
import MechOnGoImage from '../src/assets/mechongo.jpg';
import FoodSystemImage from '../src/assets/food-system.jpg';
import PortfolioImage from '../src/assets/portfolio.png';

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  const [imageError, setImageError] = useState({});

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Use your local images
  const images = {
    profile: ProfilePhoto,
    turfArena: TurfArenaImage,
    mechOnGo: MechOnGoImage,
    foodSystem: FoodSystemImage,
    portfolio: PortfolioImage
  };

  const projects = [
    {
      title: "Turf Arena",
      description: "Team project for sports turf booking with real-time slot availability and admin dashboards.",
      role: "UI Developer – contributed to UI design and owner module",
      tech: ["React", "TypeScript", "PostgreSQL"],
      type: "Group Project",
      image: images.turfArena,
      features: ["Real-time slot booking", "Admin dashboard", "Payment integration", "User management"]
    },
    {
      title: "MechOnGo",
      description: "On-demand car service platform connecting car owners with mechanics for real-time booking and secure payments.",
      role: "Frontend Developer – worked on UI design and booking flow",
      tech: ["HTML", "JavaScript", "React"],
      type: "Group Project",
      image: images.mechOnGo,
      features: ["Real-time booking", "Mechanic matching", "Secure payments", "Service tracking"]
    },
    {
      title: "Food Booking System",
      description: "Online/offline food ordering platform with login/signup, order management, and admin controls for college students.",
      role: "Full Stack Developer",
      tech: ["C#", "HTML", "MySQL"],
      type: "Individual Project",
      image: images.foodSystem,
      features: ["Online/offline ordering", "Order management", "Admin controls", "User authentication"]
    },
    {
      title: "Personal Portfolio",
      description: "Modern, responsive portfolio website built with React and Tailwind CSS featuring smooth animations and dark mode.",
      role: "Frontend Developer & Designer",
      tech: ["React", "Tailwind CSS", "JavaScript", "Vite"],
      type: "Personal Project",
      image: images.portfolio,
      features: ["Responsive design", "Smooth animations", "Dark mode", "Performance optimized"]
    }
  ];

  const skills = [
    { category: "Programming", items: ["C", "Java", "Python"], icon: FaCode },
    { category: "Web Development", items: ["HTML", "CSS", "JavaScript", "React", "TypeScript"], icon: FaRocket },
    { category: "Database", items: ["MySQL", "PostgreSQL"], icon: FaDatabase },
    { category: "Tools", items: ["GitHub", "VS Code", "Vite"], icon: FaTools }
  ];

  const handleImageError = (imageKey) => {
    setImageError(prev => ({ ...prev, [imageKey]: true }));
  };

  const ImageModal = ({ image, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
      <div className="relative max-w-4xl max-h-full">
        <img 
          src={image} 
          alt="Enlarged view" 
          className="max-w-full max-h-full object-contain rounded-lg"
          onError={() => handleImageError('modal')}
        />
        <button 
          onClick={onClose}
          className="absolute -top-12 right-0 text-white text-2xl hover:text-red-400 transition-colors bg-black bg-opacity-50 rounded-full w-8 h-8 flex items-center justify-center"
        >
          ✕
        </button>
      </div>
    </div>
  );

  const ImageWithFallback = ({ src, alt, className, fallbackText }) => (
    <div className={`relative ${className} bg-gray-700 flex items-center justify-center`}>
      {!imageError[src] ? (
        <img 
          src={src} 
          alt={alt}
          className="w-full h-full object-cover"
          onError={() => handleImageError(src)}
        />
      ) : (
        <div className="text-white text-center p-4">
          <FaCode className="text-3xl mx-auto mb-2" />
          <span className="text-sm">{fallbackText}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white font-sans overflow-hidden portfolio-container">
      {/* Image Modal */}
      {activeImage && <ImageModal image={activeImage} onClose={() => setActiveImage(null)} />}

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -inset-10 opacity-20">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-blue-500 to-purple-500 custom-float"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 80 + 30}px`,
                height: `${Math.random() * 80 + 30}px`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 10 + 10}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Header Section */}
      <header className="relative min-h-screen flex items-center justify-center px-6 pt-16">
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Profile Photo */}
          <div className="relative inline-block mb-8 group">
            <div className="relative">
              <div 
                className="w-48 h-48 rounded-full border-4 border-blue-500 shadow-2xl transform group-hover:scale-105 transition-transform duration-500 cursor-pointer overflow-hidden"
                onClick={() => setActiveImage(images.profile)}
              >
                <ImageWithFallback 
                  src={images.profile}
                  alt="Sakthivel Murugesan"
                  className="w-full h-full"
                  fallbackText="Profile Photo"
                />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </div>
            <div className="absolute -top-2 -right-2 w-10 h-10 bg-green-400 rounded-full animate-bounce flex items-center justify-center">
              <FaStar className="text-white text-sm" />
            </div>
            <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-blue-400 rounded-full animate-pulse"></div>
          </div>

          <h1 className={`text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent ${isVisible ? 'custom-slide-down' : ''}`}>
            SAKTHIVEL MURUGESAN
          </h1>
          
          <p className="text-xl md:text-2xl mb-6 opacity-90 custom-fade-in-up">
            Aspiring Frontend/UI Developer | MCA Student
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-gray-300 custom-fade-in-up">
            <div className="flex items-center gap-2 hover:text-white transition-colors">
              <FaEnvelope className="text-blue-400" />
              <span>sakthivelmurugesan3931@gmail.com</span>
            </div>
            <div className="flex items-center gap-2 hover:text-white transition-colors">
              <FaLinkedin className="text-blue-400" />
              <span>sakthivel-murugesan-3b823a378</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 custom-fade-in-up">
            <a href="#projects" className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-2">
              View My Projects
            </a>
            <button className="group border-2 border-white border-opacity-30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center gap-2">
              <FaDownload />
              Download Resume
            </button>
          </div>
        </div>
      </header>

      {/* Objective Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white border-opacity-10 transform hover:scale-105 transition-all duration-500">
            <h2 className="text-3xl font-bold mb-6 flex items-center text-blue-400">
              <FaRocket className="mr-3" />
              Career Objective
            </h2>
            <p className="text-lg leading-relaxed text-gray-300">
              To begin my career as a Frontend/UI Developer, applying skills in web development and programming 
              to deliver efficient solutions and contribute to organizational growth while continuously learning 
              and adapting to new technologies in the ever-evolving tech landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup, index) => (
              <div 
                key={skillGroup.category}
                className="bg-white bg-opacity-5 backdrop-blur-lg rounded-xl shadow-lg p-6 border border-white border-opacity-10 transform hover:scale-105 transition-all duration-300 group"
              >
                <div className="text-center mb-4">
                  <div className="bg-blue-500 bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <skillGroup.icon className="text-blue-400 text-2xl" />
                  </div>
                </div>
                <h3 className="font-bold text-xl mb-4 text-blue-400 text-center">{skillGroup.category}</h3>
                <div className="space-y-2">
                  {skillGroup.items.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Projects Section */}
      <section id="projects" className="relative py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            My Portfolio Projects
          </h2>
          <p className="text-xl text-center text-gray-300 mb-12">
            Here are some of the projects I've worked on, showcasing my skills and passion for development
          </p>
          
          <div className="space-y-16">
            {projects.map((project, index) => (
              <div 
                key={project.title}
                className={`bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden border border-white border-opacity-10 transform hover:scale-105 transition-all duration-500 ${
                  index % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                <div className="md:flex items-center">
                  {/* Project Image */}
                  <div className="md:w-1/2 p-6">
                    <div 
                      className="relative rounded-xl overflow-hidden cursor-pointer group h-64 md:h-80"
                      onClick={() => setActiveImage(project.image)}
                    >
                      <ImageWithFallback 
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full"
                        fallbackText={project.title}
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                        <FaExternalLinkAlt className="text-white text-3xl opacity-0 group-hover:opacity-100 transform scale-150 group-hover:scale-100 transition-all duration-300" />
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="bg-blue-500 bg-opacity-80 text-white px-3 py-1 rounded-full text-sm">
                          {project.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="md:w-1/2 p-8">
                    <h3 className="text-2xl font-bold mb-4 text-white">{project.title}</h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                    <p className="text-blue-300 mb-4 text-sm">{project.role}</p>
                    
                    {/* Features List */}
                    <div className="mb-6">
                      <h4 className="text-white font-semibold mb-2">Key Features:</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-300 text-sm">
                            <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, idx) => (
                        <span 
                          key={idx}
                          className="bg-purple-500 bg-opacity-20 text-purple-300 px-3 py-1 rounded-full text-sm hover:bg-opacity-30 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-500">
            <h2 className="text-3xl font-bold mb-6 text-white">Internship Experience</h2>
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2 text-white">Frontend Developer Intern – Init Company</h3>
              <p className="text-blue-100 mb-4">Jun 2025 – Present</p>
              <ul className="space-y-2 text-blue-100">
                <li className="flex items-start gap-2">
                  <FaRocket className="text-white mt-1 flex-shrink-0" />
                  <span>Working on UI development for web applications</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCode className="text-white mt-1 flex-shrink-0" />
                  <span>Hands-on experience with React, JavaScript, and database integration</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaTools className="text-white mt-1 flex-shrink-0" />
                  <span>Collaborating with the development team to improve user experience and performance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Project Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="group relative bg-white bg-opacity-5 backdrop-blur-lg rounded-xl overflow-hidden border border-white border-opacity-10 transform hover:scale-105 transition-all duration-500 cursor-pointer h-64"
                onClick={() => setActiveImage(project.image)}
              >
                <ImageWithFallback 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full"
                  fallbackText={project.title}
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                  <FaExternalLinkAlt className="text-white text-2xl opacity-0 group-hover:opacity-100 transform scale-150 group-hover:scale-100 transition-all duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 p-4 transform translate-y-0 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-semibold">{project.title}</h3>
                  <p className="text-gray-300 text-sm">{project.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Education
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-xl shadow-lg p-6 border border-white border-opacity-10 transform hover:scale-105 transition-all duration-300">
              <h3 className="text-xl font-bold mb-2 text-white">Master of Computer Applications (MCA)</h3>
              <p className="text-blue-300 mb-2">M. Kumarasamy College of Engineering</p>
              <p className="text-gray-400">2024 – Present</p>
            </div>
            <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-xl shadow-lg p-6 border border-white border-opacity-10 transform hover:scale-105 transition-all duration-300">
              <h3 className="text-xl font-bold mb-2 text-white">Bachelor of Computer Applications (BCA)</h3>
              <p className="text-blue-300 mb-2">Muthyammal College of Engineering</p>
              <p className="text-gray-400">2021 – 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="relative py-16 px-6 bg-gradient-to-t from-black to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-white">Let's Connect</h2>
          <p className="text-xl text-gray-300 mb-8">
            Ready to collaborate on exciting projects and opportunities.
          </p>
          
          <div className="flex justify-center space-x-6 text-2xl mb-8">
            <a 
              href="mailto:sakthivelmurugesan3931@gmail.com"
              className="bg-blue-500 p-4 rounded-full hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
            >
              <FaEnvelope className="text-white" />
            </a>
            <a 
              href="https://linkedin.com/in/sakthivel-murugesan-3b823a378"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-700 p-4 rounded-full hover:bg-blue-800 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
            >
              <FaLinkedin className="text-white" />
            </a>
            <a 
              href="https://github.com/yourgithub"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-700 p-4 rounded-full hover:bg-gray-800 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
            >
              <FaGithub className="text-white" />
            </a>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <p className="text-gray-400">
              © 2024 Sakthivel Murugesan. Aspiring Frontend Developer.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;