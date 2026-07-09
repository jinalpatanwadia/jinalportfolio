import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { User, Sparkles, Target, Heart } from 'lucide-react';

const aboutText =
  "Passionate and driven educator with expertise in STEM and robotics, dedicated to fostering innovation and hands-on learning. Skilled in Electronics, Arduino, Robotics, IoT, Drone Technology, and practical STEM education. I enjoy building innovative projects, mentoring students, and continuously learning emerging technologies such as PCB Design and Artificial Intelligence.";

const highlights = [
  { icon: User, label: 'STEM Education', description: 'Hands-on learning approach' },
  { icon: Sparkles, label: 'Innovation', description: 'Creative problem solving' },
  { icon: Target, label: 'Goal-Driven', description: 'Continuous improvement' },
  { icon: Heart, label: 'Passion', description: 'Dedicated educator' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-50 rounded-full blur-3xl opacity-50" />

      <div ref={ref} className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm tracking-wide uppercase">
            Get to know me
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-card p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Who I Am</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                {aboutText}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-xl shadow-card p-6 border border-gray-100 cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-primary-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{item.label}</h4>
                <p className="text-sm text-gray-500">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
