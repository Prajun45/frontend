import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Technical Skills",
      skills: [
        { name: "QA Testing (Manual)", level: 85 },
        { name: "Cypress (Automation)", level: 75 },
        { name: "Postman (API Testing)", level: 80 },
        { name: "SQL & Databases", level: 75 },
        { name: "Python (DSA)", level: 70 },
      ]
    },
    {
      title: "Frontend & Tools",
      skills: [
        { name: "HTML/CSS/JavaScript", level: 85 },
        { name: "React & TailwindCSS", level: 80 },
        { name: "Git, GitHub & VS Code", level: 85 },
        { name: "Figma (UI/UX)", level: 75 },
      ]
    }
  ];


  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Skills</h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Skills bars */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, catIdx) => (
              <div key={catIdx} className="glass-card p-6">
                <h3 className="text-xl font-bold text-white mb-6">{category.title}</h3>
                <div className="space-y-6">
                  {category.skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm font-medium text-slate-300 mb-2">
                        <span>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Soft Skills */}
          <div className="space-y-8">

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6 border-t-4 border-t-blue-500"
            >
              <h3 className="text-xl font-bold text-white mb-4">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {['Communication', 'Analytical Thinking', 'Team Collaboration', 'Time Management', 'Attention to Detail'].map((skill, i) => (
                  <span key={i} className="bg-white/10 px-3 py-1 rounded-full text-sm text-blue-300">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
