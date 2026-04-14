import React from 'react';
import { motion } from 'framer-motion';
import { Code, Mail, ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  const handleDownloadCV = (e) => {
    e.preventDefault();
    const cvData = localStorage.getItem('uploaded_cv_data');
    const cvName = localStorage.getItem('uploaded_cv_name') || 'Prajun_Acharya_CV.pdf';

    if (cvData) {
      const link = document.createElement('a');
      link.href = cvData;
      link.download = cvName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert('CV has not been uploaded yet! Please check back later.');
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -z-10 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10 mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">

          {/* Left Column: Text Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left flex flex-col items-center lg:items-start z-10 pt-10 lg:pt-0">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-blue-400 font-medium tracking-wide mb-4"
            >
              HELLO, I'M
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight"
            >
              Prajun Acharya
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl md:text-3xl text-slate-400 font-medium mb-8"
            >
              QA Engineer & Software Tester
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-xl text-slate-400 mb-10 leading-relaxed text-lg"
            >
              Detail-oriented and motivated IT professional with a background in Frontend Development.
              Passionate about ensuring software quality, usability, and performance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 w-full"
            >
              <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
                View My Work <ArrowRight size={18} />
              </a>
              <a href="#contact" className="px-8 py-3 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-all border border-white/10 backdrop-blur-md flex items-center justify-center">
                Contact Me
              </a>
              <button onClick={handleDownloadCV} className="px-8 py-3 bg-emerald-500/20 text-emerald-400 rounded-full font-medium hover:bg-emerald-500/30 transition-all border border-emerald-500/50 backdrop-blur-md flex items-center justify-center gap-2">
                Download CV <Download size={18} />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-12 flex justify-center lg:justify-start gap-6 w-full"
            >
              <a href="https://github.com/Prajun45" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors transform hover:scale-110">
                <Code size={24} />
              </a>
              <a href="mailto:acharyaprajun1221@gmail.com" className="text-slate-400 hover:text-white transition-colors transform hover:scale-110">
                <Mail size={24} />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="w-full lg:w-1/2 flex justify-center items-center relative order-first lg:order-last mt-12 lg:mt-0"
          >
            {/* Animated Glow Backdrop */}
            <motion.div
              animate={{
                rotate: [0, 90, 180, 270, 360],
                scale: [1, 1.05, 1]
              }}
              transition={{
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px] bg-gradient-to-tr from-blue-500 to-purple-600 rounded-full blur-3xl opacity-40 mix-blend-screen"
            />

            {/* Floating Image Container */}
            <motion.div
              animate={{
                y: [-15, 15, -15],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10 w-[280px] h-[280px] md:w-[400px] md:h-[400px]"
            >
              <div className="w-full h-full rounded-full border-[6px] border-white/10 overflow-hidden shadow-2xl bg-gradient-to-b from-slate-800 to-slate-900 group">
                <img
                  src="/Prajun3.jpg"
                  alt="Prajun Acharya"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/400x400/1e293b/9333ea?text=PA";
                  }}
                />
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
