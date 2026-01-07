import { motion } from 'framer-motion';
import data from '../data.json';

const About = () => {
    return (
        <section id="about" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-6xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
                        <span className="w-12 h-1 bg-accent rounded-full"></span>
                        About Me
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-text-secondary text-lg leading-relaxed">
                            <p>
                                {data.personal.about}
                            </p>
                            <p>
                                My academic journey at <span className="text-white font-medium">{data.personal.institute}</span> has equipped me with a strong foundation in Mathematics, Statistics, and Computer Science.
                            </p>
                            <p>
                                I am deeply interested in leveraging <span className="text-accent">machine learning</span> to solve complex problems and am constantly exploring the latest developments in AI research.
                            </p>
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-2xl transform rotate-6"></div>
                            <div className="relative bg-deep-blue p-8 rounded-2xl border border-white/5 shadow-xl">
                                <h3 className="text-xl font-semibold mb-4 text-white">Focus Areas</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-3 text-text-secondary">
                                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                                        Data Science & Analytics
                                    </li>
                                    <li className="flex items-center gap-3 text-text-secondary">
                                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                                        Artificial Intelligence Research
                                    </li>
                                    <li className="flex items-center gap-3 text-text-secondary">
                                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                                        Deep Learning & NLP
                                    </li>
                                    <li className="flex items-center gap-3 text-text-secondary">
                                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                                        Full Stack Development
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
