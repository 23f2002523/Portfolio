import { motion } from 'framer-motion';
import { Award, Calendar } from 'lucide-react';
import data from '../data.json';

const Achievements = () => {
    return (
        <section id="achievements" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 max-w-6xl mx-auto">
                    <span className="w-12 h-1 bg-accent rounded-full"></span>
                    Achievements & Awards
                </h2>

                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
                    {data.achievements.map((achievement, index) => (
                        <motion.div
                            key={achievement.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-deep-blue p-6 rounded-xl border border-white/10 hover:border-accent/50 transition-all duration-300 hover:-translate-y-1 group"
                        >
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                    <Award size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
                                        {achievement.title}
                                    </h3>
                                    <div className="flex items-center gap-2 text-sm text-text-secondary mb-3">
                                        <Calendar size={14} />
                                        {achievement.date}
                                    </div>
                                    <p className="text-text-secondary text-sm leading-relaxed">
                                        {achievement.description}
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

export default Achievements;
