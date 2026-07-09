import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Cpu,
  Wifi,
  Smartphone,
  Terminal,
  GitBranch,
  Monitor,
  Code2,
} from 'lucide-react';

const tools = [
  { name: 'Arduino IDE', icon: Cpu },
  { name: 'ESP8266', icon: Wifi },
  { name: 'Blynk IoT', icon: Smartphone },
  { name: 'Python', icon: Terminal },
  { name: 'C Programming', icon: Code2 },
  { name: 'Git', icon: GitBranch },
  { name: 'GitHub', icon: GitBranch },
  { name: 'VS Code', icon: Monitor },
];

export default function Tools() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="tools" className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary-100 rounded-full blur-3xl opacity-30" />

      <div ref={ref} className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm tracking-wide uppercase">
            What I Use
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Tools & Technologies
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {tools.map((tool, index) => {
            const IconComponent = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="bg-white rounded-xl shadow-card p-4 border border-gray-100 flex flex-col items-center justify-center gap-3 cursor-default group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <IconComponent className="w-6 h-6" />
                </div>
                <span className="text-xs font-medium text-gray-600 text-center">
                  {tool.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
