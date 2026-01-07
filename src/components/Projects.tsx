import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import data from '../data.json';

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 max-w-6xl mx-auto">
                    <span className="w-12 h-1 bg-accent rounded-full"></span>
                    Featured Projects
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {data.projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-deep-blue border border-white/10 rounded-xl overflow-hidden hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 flex flex-col"
                        >
                            <div className="p-8 flex-grow flex flex-col">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-accent/10 rounded-lg text-accent">
                                        <Github size={24} />
                                    </div>
                                    <a href={project.link} className="text-text-secondary hover:text-white transition-colors">
                                        <ExternalLink size={20} />
                                    </a>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                                <p className="text-text-secondary mb-6 flex-grow leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-xs font-medium text-accent bg-accent/5 px-3 py-1 rounded-full border border-accent/10">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <motion.a
                        href={data.personal.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-transparent border border-accent/50 text-white font-bold tracking-wide hover:bg-accent/10 transition-all group"
                    >
                        View More Projects
                        <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                    </motion.a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
