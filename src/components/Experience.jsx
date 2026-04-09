import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "IT Officer",
      company: "Roadshow Securities (Broker No. 92)",
      period: "March 2025 – Present",
      tasks: [
        "Handled networking operations and maintenance",
        "Managed buying, selling, and settlement processes",
        "Responsible for posting floorsheets",
        "Approved payments and handled related verifications"
      ]
    },
    {
      title: "Frontend Developer Intern",
      company: "Index IT Hub, Kathmandu",
      period: "Feb 2024 – Apr 2024",
      tasks: [
        "Developed and maintained responsive UI components using React and TailwindCSS",
        "Collaborated with developers and designers for UI improvements",
        "Performed basic functional testing and UI validation",
        "Identified and reported UI/UX inconsistencies"
      ]
    }
  ];

  const education = [
    {
      title: "Bachelor in Computer Applications (BCA)",
      school: "Patan Multiple Campus",
      period: "Present",
    },
    {
      title: "+2 Science/Management",
      school: "Pinnacle Academy",
      period: "2020",
      grade: "GPA: 3.37"
    },
    {
      title: "SEE",
      school: "Suryodaya Educational Development Academy(S.E.D.A)",
      period: "2018",
      grade: "GPA: 3.15"
    }
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Journey</h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="text-blue-400" size={28} />
              <h3 className="text-2xl font-semibold text-white">Experience</h3>
            </div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 relative border-l-4 border-l-blue-500"
                >
                  <h4 className="text-xl font-bold text-white mb-1">{exp.title}</h4>
                  <p className="text-blue-400 font-medium mb-4">{exp.company} <span className="text-slate-500 text-sm ml-2">{exp.period}</span></p>
                  <ul className="space-y-2 text-slate-300 text-sm">
                    {exp.tasks.map((task, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-blue-500 mr-2 mt-1">•</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-purple-400" size={28} />
              <h3 className="text-2xl font-semibold text-white">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 border-l-4 border-l-purple-500"
                >
                  <h4 className="text-lg font-bold text-white mb-1">{edu.title}</h4>
                  <p className="text-purple-400 font-medium">{edu.school}</p>
                  <div className="flex justify-between items-center mt-2 text-sm text-slate-400">
                    <span>{edu.period}</span>
                    {edu.grade && <span className="bg-white/10 px-2 py-1 rounded">{edu.grade}</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
