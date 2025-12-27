import { motion } from 'framer-motion';
import { memo } from 'react';
import { skills } from '../data';
import { Code2, Database, Layout, Server, Terminal, Cpu } from 'lucide-react';

const Skills = memo(() => {
    const getIcon = (category) => {
        switch (category) {
            case 'Frontend': return <Layout size={20} />;
            case 'Backend': return <Server size={20} />;
            case 'Databases': return <Database size={20} />;
            case 'Tools': return <Terminal size={20} />;
            case 'Core': return <Cpu size={20} />;
            default: return <Code2 size={20} />;
        }
    };

    return (
        <section id="skills" className="relative py-12">
            <div className="space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white">Technical Arsenal</h2>
                    <p className="text-neutral-400 text-lg max-w-2xl">
                        A curated stack of technologies I use to build scalable, high-performance applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Object.entries(skills).map(([category, items], idx) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="glass-panel p-6 rounded-3xl border border-black/5 dark:border-white/10 hover:border-black/10 dark:hover:border-white/20 transition-all duration-300"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-neutral-900 dark:text-white">
                                    {getIcon(category)}
                                </div>
                                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">{category}</h3>
                            </div>

                            <div className="space-y-3">
                                {items.map((skill, skillIdx) => (
                                    <motion.div
                                        key={skill.name}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.05 + skillIdx * 0.03, duration: 0.3 }}
                                        className="group"
                                    >
                                        <div className="flex justify-between items-center mb-1.5">
                                            <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">{skill.name}</span>
                                            <span className="text-[10px] text-neutral-500 dark:text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity">{skill.level}%</span>
                                        </div>
                                        <div className="h-1 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-neutral-900 dark:bg-white rounded-full"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    delay: idx * 0.05 + skillIdx * 0.03 + 0.1,
                                                    duration: 0.8,
                                                    ease: [0.16, 1, 0.3, 1]
                                                }}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
});

Skills.displayName = 'Skills';

export default Skills;
