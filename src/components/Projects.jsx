import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MonitorPlay } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "SmartTech Mart (E-commerce)",
      description: "A comprehensive e-commerce platform with a fully functional shopping cart, advanced product filtering, and responsive design.",
      tags: ["React", "TailwindCSS", "UI/UX", "State Management"],
      icon: <MonitorPlay size={32} className="text-blue-400 mb-4" />,
      features: [
        "React & TailwindCSS-based product UI",
        "Cart and filter features",
        "Responsive across all devices"
      ],
      link: "#"
    },
    {
      title: "Music Recommendation System",
      description: "A dynamic web application that recommends music based on user preferences and robust backend logic.",
      tags: ["PHP", "MySQL", "Dynamic Content", "Backend Logic"],
      icon: <MonitorPlay size={32} className="text-purple-400 mb-4" />,
      features: [
        "Developed using PHP for dynamic content delivery",
        "User preference tracking",
        "Database integration"
      ],
      link: "#"
    },
    {
      title: "UI Automation – Cypress",
      description: "Comprehensive automated test suite for an e-commerce website to ensure reliability and faster release cycles.",
      tags: ["Cypress", "E2E Testing", "JavaScript", "Automation"],
      icon: <MonitorPlay size={32} className="text-emerald-400 mb-4" />,
      features: [
        "Developed End-to-End Test Scripts",
        "Automated Login & User Flows",
        "Implemented Assertions & Validations",
        "Performed Basic Test Execution & Debugging"
      ],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="p-6">
                {project.icon}
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 h-16">{project.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-white mb-2">Key Highlights:</h4>
                  <ul className="text-sm text-slate-400 space-y-1">
                    {project.features.slice(0, 3).map((feat, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-blue-500 mr-2 mt-1">▹</span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/10">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-medium px-2 py-1 bg-white/5 rounded-md text-blue-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
