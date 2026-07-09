import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { X, ZoomIn } from 'lucide-react';

const certifications = [
  {
    title: 'Mastering PCB Design and Layout',
    issuer: 'Coursera',
    date: 'Jul 7, 2026',
    image: '/images/certifications/WhatsApp_Image_2026-07-08_at_12.02.31_PM.jpeg',
  },
  {
    title: 'Google AI Professional Certificate',
    issuer: 'Coursera × Google',
    date: 'Jul 1, 2026',
    image: '/images/certifications/WhatsApp_Image_2026-07-08_at_12.01.31_PM.jpeg',
  },
  {
    title: 'Certificate of Appreciation – Pan India Innovation Challenge',
    issuer: 'Amazon Future Engineer',
    date: '2023',
    image: '/images/certifications/WhatsApp_Image_2026-07-08_at_12.00.25_PM.jpeg',
  },
  {
    title: 'School Innovation Marathon Certificate',
    issuer: 'Atal Innovation Mission – Ministry of Education',
    date: '2024–25',
    image: '/images/certifications/WhatsApp_Image_2026-07-08_at_12.00.25_PM_(1).jpeg',
  },
];

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selected, setSelected] = useState<(typeof certifications)[0] | null>(null);

  return (
    <section id="certifications" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-50 rounded-full blur-3xl opacity-40" />

      <div ref={ref} className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm tracking-wide uppercase">
            Professional Achievements
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">Certifications</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelected(cert)}
              className="bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden cursor-pointer group"
            >
              <div className="relative overflow-hidden aspect-[4/3] bg-gray-50">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/20 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold text-primary-600 uppercase tracking-wide mb-1">
                  {cert.issuer}
                </p>
                <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-400">{cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 z-10 w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full object-contain max-h-[80vh]"
              />
              <div className="px-6 py-4 border-t border-gray-100">
                <p className="text-xs font-semibold text-primary-600 uppercase tracking-wide">
                  {selected.issuer}
                </p>
                <p className="text-base font-semibold text-gray-900 mt-0.5">{selected.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
