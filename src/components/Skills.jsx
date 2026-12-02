import { motion } from 'framer-motion';
import { memo } from 'react';
import { skills } from '../data';
import { Code2, Database, Layout, Server, Cpu, Wrench } from 'lucide-react';

const icons = {
  Frontend: Layout,
  Backend: Server,
  'Data & realtime': Database,
  'AI integrations': Cpu,
  'Tools & delivery': Wrench,
};

const Skills = memo(() => (
  <section id="skills" className="relative py-12">
    <div className="space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white">Technical Skills</h2>
        <p className="text-neutral-400 text-lg max-w-2xl">
          Technologies used across professional experience and public projects. Project presence does not imply production expertise.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(skills).map(([category, items], idx) => {
          const Icon = icons[category] || Code2;
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="glass-panel p-6 rounded-3xl border border-black/5 dark:border-white/10"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-neutral-900 dark:text-white">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">{category}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li key={skill} className="text-xs font-medium px-3 py-2 bg-black/5 dark:bg-white/5 rounded-full text-neutral-700 dark:text-neutral-300 border border-black/5 dark:border-white/5">
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
));

Skills.displayName = 'Skills';
export default Skills;
