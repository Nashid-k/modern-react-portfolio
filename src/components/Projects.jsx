import { motion } from 'framer-motion';
import { memo } from 'react';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { projects } from '../data';
import SpotlightCard from './ui/SpotlightCard';

const Projects = memo(() => {
    return (
        <section id="projects" className="py-12">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight">My Projects</h2>
                    <p className="text-neutral-600 dark:text-neutral-400 text-lg max-w-2xl mx-auto">
                        A selection of my recent work, featuring full-stack applications and complex system architectures.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, ease: "easeOut" }}
                            className="h-full"
                        >
                            <SpotlightCard className="group relative glass-panel overflow-hidden hover:border-white/20 transition-all duration-300 flex flex-col h-full">
                                {/* Project Preview Image or Gradient */}
                                <div className="h-48 w-full relative overflow-hidden">
                                    {project.preview ? (
                                        <>
                                            {/* Animated Image Preview */}
                                            <motion.img
                                                src={project.preview}
                                                alt={`${project.title} preview`}
                                                className="w-full h-full object-cover"
                                                initial={{ scale: 1.1 }}
                                                whileInView={{ scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                            />
                                            {/* Hover Overlay */}
                                            <motion.div
                                                className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
                                                initial={{ opacity: 0 }}
                                                whileHover={{ opacity: 1 }}
                                                transition={{ duration: 0.3 }}
                                            />
                                            {/* Zoom effect on group hover */}
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
                                        </>
                                    ) : (
                                        <>
                                            {/* Gradient Placeholder with Animation */}
                                            <div className={`h-full w-full bg-gradient-to-br ${idx % 2 === 0 ? 'from-neutral-200 to-neutral-300 dark:from-neutral-800 dark:to-black' : 'from-neutral-100 to-neutral-200 dark:from-apple-gray dark:to-black'
                                                } flex items-center justify-center relative overflow-hidden`}>
                                                <div className="absolute inset-0 bg-black/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                                <motion.span
                                                    className="text-6xl opacity-20"
                                                    initial={{ scale: 1, rotate: 0 }}
                                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                                >
                                                    {idx % 2 === 0 ? '🖥️' : '📱'}
                                                </motion.span>
                                            </div>
                                        </>
                                    )}

                                    {/* Animated Badge */}
                                    <motion.div
                                        className="absolute top-3 right-3 px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur-md rounded-full text-xs font-medium text-neutral-900 dark:text-white border border-black/10 dark:border-white/10"
                                        initial={{ opacity: 0, y: -10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 + 0.2 }}
                                    >
                                        Featured
                                    </motion.div>
                                </div>

                                <div className="p-6 md:p-8 flex flex-col flex-grow space-y-4">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-2xl font-bold text-neutral-900 dark:text-white group-hover:text-apple-blue transition-colors">
                                            {project.title}
                                        </h3>
                                        {project.live && (
                                            <motion.a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Open live demo for ${project.title}`}
                                                className="p-2 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-neutral-900 dark:text-white transition-all duration-300"
                                                whileHover={{ scale: 1.1, rotate: 45 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <ArrowUpRight size={18} />
                                            </motion.a>
                                        )}
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.split(',').map((t, i) => (
                                            <motion.span
                                                key={i}
                                                className="text-[11px] font-medium px-3 py-1 bg-black/5 dark:bg-white/5 rounded-full text-neutral-600 dark:text-apple-text border border-black/5 dark:border-white/5"
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: idx * 0.1 + i * 0.05 }}
                                                whileHover={{ scale: 1.05 }}
                                            >
                                                {t.trim()}
                                            </motion.span>
                                        ))}
                                    </div>

                                    <ul className="space-y-2 pt-2 flex-grow">
                                        {project.description.slice(0, 2).map((desc, i) => (
                                            <motion.li
                                                key={i}
                                                className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed flex gap-2"
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: idx * 0.1 + i * 0.1 }}
                                            >
                                                <span className="text-neutral-400 dark:text-white/20 mt-1">•</span>
                                                {desc}
                                            </motion.li>
                                        ))}
                                    </ul>

                                    <div className="pt-4 flex items-center gap-4 text-sm font-medium">
                                        <motion.a
                                            href={project.github || "#"}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-neutral-900 dark:text-white hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
                                            whileHover={{ x: 2 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <Github size={16} />
                                            <span>Source</span>
                                        </motion.a>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 text-sm font-medium transition-all group text-neutral-900 dark:text-white">
                        View More Projects
                        <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                </div>
            </div>
        </section >
    );
});

Projects.displayName = 'Projects';

export default Projects;
