import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Server, Database, BrainCircuit, Wrench } from 'lucide-react';

const techGroups = [
    {
        title: "Frontend",
        icon: <Monitor size={24} />,
        items: ["React", "Tailwind CSS", "HTML", "CSS", "JavaScript"]
    },
    {
        title: "Backend",
        icon: <Server size={24} />,
        items: ["Node.js", "Express"]
    },
    {
        title: "Database",
        icon: <Database size={24} />,
        items: ["MongoDB"]
    },
    {
        title: "AI & Logic",
        icon: <BrainCircuit size={24} />,
        items: ["OpenAI API", "Rule-based engines", "Data analysis logic"]
    },
    {
        title: "Tools",
        icon: <Wrench size={24} />,
        items: ["Git", "GitHub", "Vercel", "Netlify"]
    }
];

const TechStack = () => {
    return (
        <section id="skills" className="py-24 bg-brand-dark relative z-10">
            {/* Background element */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-purple/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Technical <span className="text-gradient">Arsenal</span>
                    </h2>
                    <p className="text-slate-400 text-lg font-light">
                        Tools and technologies I use to build scalable intelligent applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                    {techGroups.map((group, groupIdx) => (
                        <motion.div
                            key={groupIdx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: groupIdx * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="glass-panel rounded-2xl p-8 hover:border-brand-blue/30 transition-all group"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <motion.div
                                    animate={{
                                        y: [0, -5, 0],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: groupIdx * 0.2
                                    }}
                                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-white shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.7)] transition-shadow"
                                >
                                    {group.icon}
                                </motion.div>
                                <h3 className="text-xl font-bold text-white">{group.title}</h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {group.items.map((item, id) => (
                                    <span
                                        key={id}
                                        className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-full text-sm font-medium transition-colors"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
