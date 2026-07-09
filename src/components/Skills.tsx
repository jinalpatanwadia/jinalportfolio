import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Cpu,
  Bot,
  Wifi,
  Plane,
  CircuitBoard,
  Brain,
  Code,
  Terminal,
  Users,
  MessageSquare,
  Handshake,
  Lightbulb,
  Search,
  RefreshCw,
  Palette,
  Clock,
  GraduationCap,
} from 'lucide-react';

const technicalSkills = [
  { name: 'Electronics', icon: Cpu, level: 90, color: '#2563EB', bg: 'from-blue-500 to-blue-600' },
  { name: 'Robotics', icon: Bot, level: 85, color: '#7C3AED', bg: 'from-violet-500 to-violet-600' },
  { name: 'Arduino', icon: CircuitBoard, level: 88, color: '#059669', bg: 'from-emerald-500 to-emerald-600' },
  { name: 'ESP8266', icon: Wifi, level: 80, color: '#0891B2', bg: 'from-cyan-500 to-cyan-600' },
  { name: 'IoT', icon: Wifi, level: 82, color: '#2563EB', bg: 'from-blue-400 to-blue-500' },
  { name: 'Drone Tech', icon: Plane, level: 75, color: '#D97706', bg: 'from-amber-500 to-amber-600' },
  { name: 'PCB Design', icon: CircuitBoard, level: 40, color: '#DB2777', bg: 'from-pink-500 to-pink-600', tag: 'Learning' },
  { name: 'AI', icon: Brain, level: 35, color: '#7C3AED', bg: 'from-purple-500 to-purple-600', tag: 'Learning' },
  { name: 'Python', icon: Terminal, level: 45, color: '#16A34A', bg: 'from-green-500 to-green-600', tag: 'Beginner' },
  { name: 'C Programming', icon: Code, level: 50, color: '#1D4ED8', bg: 'from-blue-600 to-blue-700', tag: 'Beginner' },
];

const professionalSkills = [
  { name: 'Leadership', icon: Users, color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { name: 'Communication', icon: MessageSquare, color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  { name: 'Teamwork', icon: Handshake, color: 'bg-violet-100 text-violet-700 border-violet-200' },
  { name: 'Problem Solving', icon: Lightbulb, color: 'bg-amber-100 text-amber-700 border-amber-200' },
  { name: 'Critical Thinking', icon: Search, color: 'bg-cyan-100 text-cyan-700 border-cyan-200' },
  { name: 'Adaptability', icon: RefreshCw, color: 'bg-pink-100 text-pink-700 border-pink-200' },
  { name: 'Creativity', icon: Palette, color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { name: 'Time Management', icon: Clock, color: 'bg-teal-100 text-teal-700 border-teal-200' },
  { name: 'Mentoring', icon: GraduationCap, color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
];

function CircleProgress({ level, color, size = 80 }: { level: number; color: string; size?: number }) {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="5"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={isInView ? { strokeDashoffset: circumference - (level / 100) * circumference } : {}}
          transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
        />
      </svg>
      <span className="absolute text-white font-bold text-sm">{level}%</span>
    </div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'technical' | 'professional'>('technical');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary-50 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-50 rounded-full blur-3xl opacity-30" />

      <div ref={ref} className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary-600 font-semibold text-sm tracking-wide uppercase">
            What I Do Best
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">Skills</h2>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex justify-center mb-10"
        >
          <div className="inline-flex bg-gray-100 rounded-xl p-1 gap-1">
            {(['technical', 'professional'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors capitalize ${
                  activeTab === tab ? 'text-white' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary-600 rounded-lg"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{tab} Skills</span>
              </button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'technical' ? (
            <motion.div
              key="technical"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
            >
              {technicalSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.07 }}
                    whileHover={{ y: -6, scale: 1.04 }}
                    className={`relative bg-gradient-to-br ${skill.bg} rounded-2xl p-4 flex flex-col items-center gap-3 shadow-lg cursor-default overflow-hidden`}
                  >
                    {/* Background shine */}
                    <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-white/10" />
                    <div className="absolute -bottom-4 -left-4 w-14 h-14 rounded-full bg-white/10" />

                    {/* Tag badge */}
                    {skill.tag && (
                      <span className="absolute top-2.5 right-2.5 text-[9px] font-bold bg-white/25 text-white px-1.5 py-0.5 rounded-full uppercase tracking-wide">
                        {skill.tag}
                      </span>
                    )}

                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    <CircleProgress level={skill.level} color={skill.color} size={72} />

                    <p className="text-white font-semibold text-xs text-center leading-tight">
                      {skill.name}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="professional"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
            >
              {professionalSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.07 }}
                    whileHover={{ scale: 1.04, y: -4 }}
                    className={`flex items-center gap-4 px-5 py-4 rounded-2xl border-2 ${skill.color} cursor-default`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-sm">{skill.name}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
