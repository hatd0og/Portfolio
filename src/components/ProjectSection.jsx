// App.jsx (or your main page)
import { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Code, Palette, PencilRuler, Github } from 'lucide-react';
import ScrollReveal from 'scrollreveal';

// Import your images
import frontend from "../assets/images/frontend/htmlCss.jpg";
import canva from "../assets/images/canva/canva.jpg";
import figma from "../assets/images/canva/figma.png";
import adobe from "../assets/images/PS_AI/ai_ps.jpg";

import myportfolio from "../assets/images/frontend/myportfolio.png";
import inventoryweb from "../assets/images/frontend/inventoryweb.jpg";
import fbUi from "../assets/images/frontend/fb-ui.jpg";
import pixel from "../assets/images/frontend/heart.jpg";

import apple from "../assets/images/PS_AI/apple.jpeg";
import donuts from "../assets/images/PS_AI/donuts.jpeg";
import logo from "../assets/images/PS_AI/logo.jpeg";
import logo2 from "../assets/images/PS_AI/logo2.jpeg";
import orange from "../assets/images/PS_AI/orange.jpeg";
import packaging1 from "../assets/images/PS_AI/packaging1.jpeg";
import packaging2 from "../assets/images/PS_AI/packaging2.jpeg";
import paperbag from "../assets/images/PS_AI/paperbag.jpeg";
import poster1 from "../assets/images/PS_AI/poster1.jpg";
import poster2 from "../assets/images/PS_AI/poster2.jpeg";
import poster3 from "../assets/images/PS_AI/poster3.jpeg";
import poster4 from "../assets/images/PS_AI/poster4.jpeg";
import servify_logo from "../assets/images/PS_AI/servify_logo.png";

import animalsActivityBook from "../assets/images/canva/animalsActivityBook.png";
import animalsActivityBookCover from "../assets/images/canva/animalsActivityBookCover.png";
import artlyCreatesLogo from "../assets/images/canva/artlyCreatesLogo.png";
import dinoActivityBook from "../assets/images/canva/dinoActivityBook.png";
import dinoActivityBookPages from "../assets/images/canva/dinoActivityBookPages.png";
import jungleActivityBook from "../assets/images/canva/jungleActivityBook.png";
import jungleActivityBookPages from "../assets/images/canva/jungleActivityBookPages.png";

import petville from "../assets/images/figma/ui-petville.png";
import crochet from "../assets/images/figma/ui-crochet.png";
import servify from "../assets/images/figma/ui-servify.png";

// ===== Modal Component =====
const ProjectModal = ({ project, isOpen, onClose, initialIndex = 0 }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(initialIndex);

  useEffect(() => setCurrentImageIndex(0), [project]);

  useEffect(() => {
    const handleEscape = (e) => { if (e.key === 'Escape' && isOpen) onClose(); };
    if (isOpen) document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const nextImage = () => setCurrentImageIndex(prev => prev === project.gallery.length - 1 ? 0 : prev + 1);
  const prevImage = () => setCurrentImageIndex(prev => prev === 0 ? project.gallery.length - 1 : prev - 1);
  const currentGithubLink = project.githubLinks?.[currentImageIndex];
  const currentDescription = project.descriptions?.[currentImageIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-12 right-0 text-white hover:text-blue-400 z-10">
          <X className="w-8 h-8" />
        </button>

        <div className="text-center mb-6">
          <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
        </div>

        <div className="relative bg-slate-900/50 rounded-xl overflow-hidden border border-blue-500/30">
          <img src={project.gallery[currentImageIndex]} alt={`${project.title} - Image ${currentImageIndex + 1}`} className="w-full h-auto max-h-[70vh] object-contain" />

          {project.gallery.length > 1 && (
            <>
              <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-slate-800 text-white p-3 rounded-full transition-all hover:scale-110 z-10">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-slate-800 text-white p-3 rounded-full transition-all hover:scale-110 z-10">
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="absolute bottom-4 left-4 bg-slate-900/80 px-4 py-2 rounded-full text-white text-sm z-10">
            {currentImageIndex + 1} / {project.gallery.length}
          </div>

          {currentGithubLink && (
            <a href={currentGithubLink} target="_blank" rel="noopener noreferrer"
               className="absolute bottom-4 right-4 bg-slate-900/90 hover:bg-blue-600 text-white px-4 py-2.5 rounded-lg transition-all hover:scale-105 flex items-center gap-2 font-medium shadow-lg border border-slate-700 hover:border-blue-500 z-10"
               onClick={(e) => e.stopPropagation()}>
              <Github className="w-5 h-5" />
              <span className="hidden sm:inline">View Repository</span>
              <span className="sm:hidden">Repo</span>
            </a>
          )}
        </div>

        <div className="mt-4 bg-slate-900/50 rounded-lg p-4 border border-blue-500/20">
          <p className={`text-sm ${currentDescription ? 'text-gray-300' : 'text-gray-500 italic'}`}>
            {currentDescription || 'No description yet...'}
          </p>
        </div>

        {project.gallery.length > 1 && (
          <div className="flex justify-center gap-3 mt-6 overflow-x-auto pb-2">
            {project.gallery.map((img, idx) => (
              <button key={idx} onClick={() => setCurrentImageIndex(idx)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${idx === currentImageIndex ? 'border-blue-500 scale-110' : 'border-slate-700 hover:border-blue-400/50 opacity-60 hover:opacity-100'}`}>
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ===== About Section =====
export const AboutSection = () => {
  useEffect(() => {
    const sr = ScrollReveal({ reset: true, distance: '60px', duration: 1500, delay: 400 });
    sr.reveal('h2', { delay: 300, origin: 'left' });
    sr.reveal('.about-text', { delay: 500, origin: 'left' });
    sr.reveal('.about-card', { interval: 200, origin: 'bottom' });
  }, []);

  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">About <span className="gradient"> Me</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-center">
          <div className="space-y-6 about-text">
            <h3 className="text-2xl font-semibold">Passionate Front-End Developer & Graphics Designer</h3>
            <p className="text-gray-500 dark:text-gray-400">I’m a front-end developer and graphics designer focused on creating responsive, visually driven digital experiences. Whether building interfaces or designing graphics, I aim to produce work that is functional, clean, and impactful.</p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="button">Get In Touch</a>
              <a href="/cv.pdf" className="button rounded-full bg-[#2E2E3A] text-white hover:bg-[#3A3A47]">Download CV</a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="p-[2px] rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 card-hover about-card">
              <div className="gradient-border p-6 flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10"><Code className="h-6 w-6 text-primary"/></div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Front-End Development</h4>
                  <p className="text-gray-500 dark:text-gray-400">Builds responsive, user-friendly websites using HTML, CSS, and JavaScript.</p>
                </div>
              </div>
            </div>

            <div className="p-[2px] rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 card-hover about-card">
              <div className="gradient-border p-6 flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10"><Palette className="h-6 w-6 text-primary"/></div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Visual Graphics Design</h4>
                  <p className="text-gray-500 dark:text-gray-400">Creates eye-catching posters, logos, and digital assets through strong design principles.</p>
                </div>
              </div>
            </div>

            <div className="p-[2px] rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 card-hover about-card">
              <div className="gradient-border p-6 flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10"><PencilRuler className="h-6 w-6 text-primary"/></div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">UI/UX Design</h4>
                  <p className="text-gray-500 dark:text-gray-400">Designs clean, intuitive interfaces and user flows using Figma and modern design practices.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ===== Project Section =====
export const ProjectSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sectionRef = useRef(null);

  const projects = [
      {
      title: "Front-End Projects",
      description: "A mix of front-end creations, from my personal portfolio to school project designs.",
      tags: ["Portfolio", "School projects"],
      image: frontend,
      gallery: [
        myportfolio,
        inventoryweb,
        fbUi,
        pixel
      ],
      // Add GitHub links for each image in the gallery
      githubLinks: [
        "https://github.com/hatd0og/MyPortfolio",
        "https://github.com/hatd0og/inventoryweb",
        "https://github.com/hatd0og/fb-ui",
        "https://github.com/hatd0og/pixeled-heart"
      ],
      // Add descriptions for each image (optional)
      descriptions: [
        "My personal portfolio website built with React and Tailwind CSS. Features smooth animations, responsive design, and modern UI/UX principles.",
        "A comprehensive inventory management system for tracking products, stock levels, and sales. Built with React and includes real-time updates.",
        "A Facebook UI clone created as a learning project to practice responsive design and component architecture.",
        "An interactive pixel art creator where users can draw heart designs. Features color picker and save functionality."
      ]
    },
    {
      title: "Graphic Design Projects",
      description: "A blend of branding and visual design, featuring unique logos, eye-catching posters, and product packaging.",
      tags: ["Logo", "Poster", "Packaging"],
      image: adobe,
      gallery: [
        poster1,
        poster2,
        poster3,
        poster4,
        paperbag,
        packaging1,
        packaging2,
        logo,
        logo2,
        servify_logo,
        apple,
        orange,
        donuts
      ],
      // Add descriptions for graphic design projects
      descriptions: [
        "Marketing poster featuring bold typography and vibrant colors for a summer campaign.",
        "Event promotion poster with modern geometric design elements.",
        "Product launch poster with minimalist aesthetic and strong visual hierarchy.",
        null, // This will show "No description yet..."
        "Eco-friendly paper bag design with sustainable branding elements.",
        "Premium product packaging featuring elegant color palette and clean lines.",
        "Modern packaging design with focus on brand identity and shelf appeal.",
        "Corporate logo design emphasizing professionalism and trust.",
        "Creative logo with playful elements for a startup brand.",
        "Servify brand logo - clean, modern, and service-oriented design.",
        null,
        null,
        null
      ]
    },
    {
      title: "Canva Projects",
      description: "A mix of Canva creations, including activity books, school social media visuals, and logos",
      tags: ["Activity Books", "School Facebook Page Visuals", "Logo"],
      image: canva,
      gallery: [
        artlyCreatesLogo,
        animalsActivityBook,
        animalsActivityBookCover,
        dinoActivityBook,
        dinoActivityBookPages,
        jungleActivityBook,
        jungleActivityBookPages
      ],
      descriptions: [
        "Artly Creates brand logo - colorful and creative design for an art-focused brand.",
        "Educational animals activity book with engaging illustrations and learning exercises.",
        "Eye-catching cover design for the animals activity book featuring playful animal characters.",
        "Dinosaur-themed activity book with fun facts and interactive activities for kids.",
        "Interior pages of the dino activity book featuring puzzles, coloring pages, and educational content.",
        "Jungle adventure activity book with exploration-themed activities and wildlife education.",
        "Detailed pages from the jungle activity book with maze games, matching exercises, and jungle facts."
      ]
    },
    {
      title: "UI/UX Design Projects",
      description: "Figma landing page concepts showcasing modern and intuitive UI.",
      tags: ["Figma"],
      image: figma,
      gallery: [
        petville,
        crochet,
        servify
      ],
      descriptions: [
        "Petville - A pet adoption platform with friendly UI, featuring pet profiles, search filters, and adoption workflow.",
        "Crochet community website design with tutorial sections, pattern library, and social features for crafters.",
        "Servify - Service marketplace landing page with clean layout, service categories, and booking system."
      ]
    },
  ];

  useEffect(() => {
    if (sectionRef.current) {
      const sr = ScrollReveal({ reset: true, distance: '50px', duration: 1000, delay: 200, easing: 'ease-out' });
      sr.reveal(sectionRef.current.querySelectorAll('.project-card'), { interval: 150, origin: 'bottom', opacity: 0 });
    }
  }, []);

  const openModal = (project) => { setSelectedProject(project); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setTimeout(() => setSelectedProject(null), 300); };

  return (
    <>
      <section ref={sectionRef} className="py-20 px-4 relative" id="projects">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Featured <span className="text-transparent bg-clip-text gradient">Projects</span></h2>
            <p className="text-gray-400 dark:text-gray-400 text-lg max-w-2xl mx-auto">A showcase of my recent work and creative experiments</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, idx) => (
              <div key={idx} className="group relative bg-card rounded-xl border border-blue-500/30 overflow-hidden transition-all duration-700 transform hover:border-purple-500/50 hover:-translate-y-2 project-card">
                {/* Image Container */}
                <div className="relative h-40 overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
                </div>
                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-500 transition-all">{project.title}</h3>
                  <p className="text-gray-400 text-xs mb-3 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag, i) => <span key={i} className="px-3 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30">{tag}</span>)}
                  </div>
                  <button onClick={() => openModal(project)} className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-purple-400 transition-colors group/link">
                    View Project
                    <svg className="w-4 h-4 ml-2 transition-transform group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && <ProjectModal project={selectedProject} isOpen={isModalOpen} onClose={closeModal} />}
    </>
  );
};
