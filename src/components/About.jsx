import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-2xl transform rotate-3 scale-105 opacity-50 blur-lg" />
              <img 
                src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop" 
                alt="Programming" 
                className="relative rounded-2xl shadow-2xl object-cover h-[400px] w-full"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-slate-300"
          >
            <p className="text-lg leading-relaxed">
              I am an entry-level QA Engineer and Software Tester with a solid foundation in Frontend Development. I enjoy bridging the gap between elegant UI and robust functionality.
            </p>
            <p className="text-lg leading-relaxed">
              With experience in manual testing, test case design, and basic automation using Cypress, I strive to ensure the highest software quality and an exceptional user experience across the full application lifecycle.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">1+</div>
                <div className="text-sm font-medium">Years Experience</div>
              </div>
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">5+</div>
                <div className="text-sm font-medium">Projects Tested</div>
              </div>
            </div>
            
            <div className="pt-6">
              <h3 className="text-xl font-semibold text-white mb-4">Contact Info</h3>
              <ul className="space-y-2">
                <li><span className="text-blue-400 mr-2">Email:</span> acharyaprajun1221@gmail.com</li>
                <li><span className="text-blue-400 mr-2">Phone:</span> +977 9761632750</li>
                <li><span className="text-blue-400 mr-2">Location:</span> Godawari-4, Lalitpur</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
