import { motion } from 'framer-motion';
import { Info, Zap, Brain, Trophy } from 'lucide-react';
import {
    SiPython, SiJavascript, SiMysql, SiGithub,
    SiFlask, SiVuedotjs, SiReact, SiDocker, SiJupyter, SiLinux, SiFigma
} from 'react-icons/si';
import {
    FaUsers, FaMicrophone, FaPenNib, FaUserTie, FaComments, FaJava
} from 'react-icons/fa';
import { VscCode } from 'react-icons/vsc';
import data from '../data.json';

const iconMap: Record<string, React.ReactNode> = {
    "Python": <SiPython />,
    "Flask": <SiFlask />,
    "JavaScript": <SiJavascript />,
    "Vue.js": <SiVuedotjs />,
    "React.js": <SiReact />,
    "Java": <FaJava />,
    "SQL": <SiMysql />,
    "VS Code": <VscCode />,
    "GitHub": <SiGithub />,
    "Docker": <SiDocker />,
    "Thunder Client": <Zap />, // Similar to lightning bolt logo
    "Jupyter Notebook": <SiJupyter />,
    "Linux": <SiLinux />,
    "Figma": <SiFigma />,
    "Competitive Sports": <Trophy />,
    "Analytical Thinking": <Brain />,
    "Leadership": <FaUsers />,
    "Public Speaking": <FaMicrophone />,
    "Content Writing": <FaPenNib />,
    "Team Management": <FaUserTie />,
    "Communication": <FaComments />
};

const categoryColors: Record<string, string> = {
    "Technical Skills": "from-purple-500 to-violet-600",
    "Developer Tools": "from-cyan-400 to-blue-500",
    "Soft Skills": "from-blue-500 to-indigo-600"
};

const categoryBgColors: Record<string, string> = {
    "Technical Skills": "bg-purple-500/10 text-purple-400",
    "Developer Tools": "bg-cyan-500/10 text-cyan-400",
    "Soft Skills": "bg-blue-500/10 text-blue-400"
};

const Skills = () => {
    const categories = ["Technical Skills", "Developer Tools", "Soft Skills"];

    return (
        <section id="skills" className="py-20 relative z-10">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 max-w-6xl mx-auto">
                    <span className="w-12 h-1 bg-accent rounded-full"></span>
                    Skills & Expertise
                </h2>

                <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                    {categories.map((category) => (
                        <div key={category} className="space-y-8">
                            <h3 className="text-2xl font-semibold text-center mb-8 text-white/90">{category}</h3>

                            <div className="space-y-6">
                                {data.skills
                                    .filter(skill => skill.category === category)
                                    .map((skill, index) => (
                                        <motion.div
                                            key={skill.name}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="group"
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-3">
                                                    <div className={`p-2 rounded-lg ${categoryBgColors[category]} group-hover:scale-110 transition-transform`}>
                                                        {iconMap[skill.name] || <Info size={16} />}
                                                    </div>
                                                    <span className="font-medium text-white/90">{skill.name}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm text-text-secondary">{skill.level}%</span>
                                                    <Info size={14} className="text-text-secondary/50 hover:text-text-secondary cursor-help" />
                                                </div>
                                            </div>

                                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                                                    className={`h-full rounded-full bg-gradient-to-r ${categoryColors[category]} shadow-[0_0_10px_rgba(139,92,246,0.3)]`}
                                                />
                                            </div>
                                        </motion.div>
                                    ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
