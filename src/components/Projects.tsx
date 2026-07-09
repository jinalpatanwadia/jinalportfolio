import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Trash2,
  Zap,
  Wind,
  Droplets,
  Home,
  Wifi,
  Smartphone,
  Flame,
  Shield,
  Lightbulb,
} from 'lucide-react';

const projects = [
  {
    title: 'Waste Management System',
    description: 'An automation-based waste management solution using Arduino.',
    icon: Trash2,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Garbage to Electricity',
    description: 'Conceptual project focused on converting waste into useful energy.',
    icon: Zap,
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    title: 'Air Carbon Filtration System',
    description: 'Environmental technology project for improving air quality.',
    icon: Wind,
    color: 'bg-cyan-100 text-cyan-600',
  },
  {
    title: 'Smart Irrigation System',
    description: 'IoT-based irrigation automation using sensors.',
    icon: Droplets,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Home Automation System',
    description: 'Arduino-based smart home automation project.',
    icon: Home,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Web Server Controlled Projects',
    description: 'ESP8266-based remote device control over Wi-Fi.',
    icon: Wifi,
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    title: 'Blynk IoT Projects',
    description: 'IoT applications controlled using the Blynk platform.',
    icon: Smartphone,
    color: 'bg-pink-100 text-pink-600',
  },
  {
    title: 'Emergency Fire Exit System',
    description: 'Smart emergency safety solution.',
    icon: Flame,
    color: 'bg-red-100 text-red-600',
  },
  {
    title: 'Home Security System',
    description: 'IoT-based security monitoring system.',
    icon: Shield,
    color: 'bg-orange-100 text-orange-600',
  },
  {
    title: 'Smart Street Light',
    description: 'Automatic street lighting system using sensors.',
    icon: Lightbulb,
    color: 'bg-amber-100 text-amber-600',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30" />

      <div ref={ref} className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm tracking-wide uppercase">
            What I've Built
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">Projects</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-card p-6 border border-gray-100 cursor-default group"
            >
              <div
                className={`w-14 h-14 rounded-xl ${project.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}
              >
                <project.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
