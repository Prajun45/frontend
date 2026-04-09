import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, X } from 'lucide-react';

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const certificates = [
    {
      title: "Frontend Development Training — Evolve IT Hub",
      description: "Successfully completed training on modern Frontend Development.",
      image: "/certificate2.jpg", // Make sure to place your certificate.png in the public folder!
    },
    {
      title: "Data Analytics and Power BI Workshop — Vrit Jobs",
      description: "Successfully completed training on Data Analytics and Power BI.",
      image: "/certificate.png",
    },
    {
      title: "Graphic Designing Training — Animax Animation Academy",
      description: "Successfully completed training on Graphic Designing.",
      image: "/certificate3.jpg",
    }
  ];

  return (
    <section id="certificates" className="py-20 relative bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card group relative overflow-hidden rounded-xl border border-white/10 flex flex-col hover:border-purple-500/50 transition-colors cursor-pointer"
              onClick={() => setSelectedCert(cert)}
            >
              {/* Image Container */}
              <div className="h-48 overflow-hidden relative border-b border-white/10 bg-slate-800/80 flex items-center justify-center">
                {/* Fallback gradient background */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent" />
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/600x400/1e293b/9333ea?text=Your+Certificate+Here";
                  }}
                />
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start gap-3 mb-3">
                  <Award className="text-purple-400 mt-1 shrink-0" size={24} />
                  <h3 className="text-xl font-bold text-white leading-tight">{cert.title}</h3>
                </div>
                <p className="text-slate-400 text-sm ml-9">{cert.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Screen Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm shadow-2xl"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh] bg-slate-800 rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-slate-900/50 hover:bg-purple-500/50 text-white rounded-full backdrop-blur-md transition-colors"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              <div className="w-full flex-1 min-h-0 overflow-auto flex items-center justify-center p-4 bg-slate-900/50">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/1200x800/1e293b/9333ea?text=" + encodeURIComponent(selectedCert.title.replace(/ /g, "+"));
                  }}
                />
              </div>

              <div className="p-6 bg-slate-800/90 border-t border-white/10 shrink-0">
                <div className="flex items-start gap-4">
                  <Award className="text-purple-400 mt-1 shrink-0" size={28} />
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white leading-tight mb-2">{selectedCert.title}</h3>
                    <p className="text-slate-300 text-sm md:text-base">{selectedCert.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
