import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, MapPin, Award } from 'lucide-react';

const educationData = [
  {
    institution: 'Sardar Patel University',
    degree: 'Master of Science (M.Sc.)',
    specialization: 'Electronics',
    cgpa: '7.00',
    icon: GraduationCap,
  },
  {
    institution: 'V.P. & R.P.T.P Science College',
    degree: 'Bachelor of Science (B.Sc.)',
    specialization: 'Instrumentation',
    cgpa: '7.31',
    icon: Award,
  },
];

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30" />

      <div ref={ref} className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm tracking-wide uppercase">
            Academic Background
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">Education</h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-400 via-primary-500 to-primary-600" />

          {educationData.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.2 }}
              className={`relative flex items-start gap-8 mb-12 ${
                index === educationData.length - 1 ? '' : ''
              }`}
            >
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-white shadow-lg border-4 border-primary-500 flex items-center justify-center z-10">
                <edu.icon className="w-7 h-7 text-primary-600" />
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex-1 bg-white rounded-2xl shadow-card p-6 md:p-8 border border-gray-100"
              >
                <div className="flex flex-wrap items-start gap-3 mb-3">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                    {edu.degree}
                  </h3>
                  <span className="px-3 py-1 bg-primary-100 text-primary-600 text-sm font-semibold rounded-full">
                    CGPA: {edu.cgpa}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <MapPin className="w-4 h-4 text-primary-500" />
                  <span className="font-medium">{edu.institution}</span>
                </div>

                <p className="text-gray-500">
                  Specialization in <span className="font-semibold text-gray-700">{edu.specialization}</span>
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
