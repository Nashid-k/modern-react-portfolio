import { motion } from 'framer-motion';
import { memo } from 'react';
import { GraduationCap } from 'lucide-react';
import { education } from '../data';

const Education = memo(() => (
  <section id="education" className="relative py-8">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center">
          <GraduationCap size={24} className="text-neutral-900 dark:text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight">Education</h2>
      </div>
      <div className="space-y-6">
        {education.map((edu) => (
          <div key={edu.degree} className="p-6 glass-panel">
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">{edu.degree}</h3>
            {edu.institution && <p className="mt-2 text-neutral-600 dark:text-neutral-400 text-sm font-medium">{edu.institution}</p>}
          </div>
        ))}
      </div>
    </motion.div>
  </section>
));

Education.displayName = 'Education';
export default Education;
