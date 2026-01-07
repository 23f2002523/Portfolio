import { motion } from 'framer-motion';
import { Trophy, Calendar } from 'lucide-react';
import data from '../data.json';

const Experience = () => {
    return (
        <section id="experience" className="py-20">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 max-w-6xl mx-auto">
                    <span className="w-12 h-1 bg-accent rounded-full"></span>
                    Experience & Achievements
                </h2>

                <div className="max-w-6xl mx-auto space-y-8">
                    {data.experience.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-8 md:pl-0"
                        >
                            {/* Timeline Line (Desktop) */}
                            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-white/10 transform -translate-x-1/2"></div>

                            <div className={`md:flex items-center justify-between gap-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                <div className="hidden md:block w-1/2"></div>

                                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-accent border-4 border-deep-blue transform -translate-x-1.5 md:-translate-x-1/2 mt-1.5"></div>

                                <div className="md:w-1/2 bg-secondary/30 p-6 rounded-xl border border-white/5 hover:border-accent/30 transition-colors">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                        <div className="flex items-center gap-2 text-sm text-accent">
                                            <Calendar size={14} />
                                            {exp.duration}
                                        </div>
                                    </div>
                                    <h4 className="text-lg text-text-secondary font-medium mb-3 flex items-center gap-2">
                                        <Trophy size={16} className="text-yellow-500" />
                                        {exp.company}
                                    </h4>
                                    <p className="text-text-secondary text-sm leading-relaxed">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
