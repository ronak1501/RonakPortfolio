import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, Code, ChartBar } from 'lucide-react';

const experiences = [
    {
        id: 'motilal',
        role: 'VRM',
        company: 'Motilal Oswal Mutual Fund',
        period: 'Dec 2024 – Feb 2026',
        icon: <ChartBar size={24} className="text-brand-purple" />,
        bullets: [
            "Managed investor portfolios and addressed real-time investment queries",
            "Analyzed mutual fund performance and market trends for client discussions",
            "Assisted investors in SIP planning and asset allocation strategies",
            "Identified behavioral investment patterns across different risk profiles",
            "Bridged the gap between raw market data and investor understanding",
            "Developed strong understanding of AMC operations and fund positioning"
        ],
        tech: ["Market Analysis", "Portfolio Management", "Behavioral Finance"]
    },
    {
        id: 'meditrust',
        role: 'Frontend Developer',
        company: 'Meditrust',
        period: 'Aug 2022 – Nov 2024',
        icon: <Code size={24} className="text-brand-blue" />,
        bullets: [
            "Designed responsive interfaces for e-diagnostics booking systems",
            "Built patient dashboards for appointment and report management",
            "Conducted usability testing and optimized user journeys",
            "Collaborated with backend and operations teams"
        ],
        tech: ["ReactJS", "Node.js", "Tailwind CSS"]
    }
];

const WorkHistory = () => {
    const [activeTab, setActiveTab] = useState(experiences[0].id);

    const activeExp = experiences.find(exp => exp.id === activeTab);

    return (
        <section id="experience" className="py-24 bg-brand-dark relative z-10">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Where I've <span className="text-gradient">Worked</span>
                    </h2>
                </motion.div>

                <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
                    {/* Tabs */}
                    <div className="flex flex-row md:flex-col overflow-x-auto md:w-1/3 border-b md:border-b-0 md:border-l border-white/10 pb-4 md:pb-0 scrollbar-hide">
                        {experiences.map((exp) => (
                            <button
                                key={exp.id}
                                onClick={() => setActiveTab(exp.id)}
                                className={`relative flex items-center gap-3 px-6 py-4 text-left font-medium whitespace-nowrap md:whitespace-normal transition-colors ${activeTab === exp.id ? 'text-white bg-white/5' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                                    }`}
                            >
                                {activeTab === exp.id && (
                                    <motion.div
                                        layoutId="activeTabMarker"
                                        className="absolute -bottom-[2px] left-0 right-0 h-1 md:h-full md:w-1 md:-left-[2px] md:bottom-0 md:top-0 bg-gradient-to-r md:bg-gradient-to-b from-brand-blue to-brand-purple"
                                    />
                                )}
                                <span className="flex items-center justify-center p-2 rounded-lg bg-white/5">
                                    {exp.icon}
                                </span>
                                <span className="text-lg">{exp.company}</span>
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="md:w-2/3 min-h-[400px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="glass-panel p-8 md:p-10 rounded-2xl h-full border border-white/5"
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-1">
                                            {activeExp.role}
                                        </h3>
                                        <p className="text-brand-blue font-medium flex items-center gap-2">
                                            <Briefcase size={18} />
                                            {activeExp.company}
                                        </p>
                                    </div>
                                    <div className="text-slate-400 flex items-center gap-2 font-mono text-sm bg-white/5 px-4 py-2 rounded-full">
                                        <Calendar size={16} />
                                        {activeExp.period}
                                    </div>
                                </div>

                                <ul className="space-y-4 mb-8">
                                    {activeExp.bullets.map((bullet, index) => (
                                        <motion.li
                                            key={index}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-start gap-3 text-slate-300 leading-relaxed font-light"
                                        >
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-purple flex-shrink-0" />
                                            {bullet}
                                        </motion.li>
                                    ))}
                                </ul>

                                <div>
                                    <h4 className="text-sm uppercase tracking-wider text-slate-500 mb-3 font-semibold">Technologies / Skills</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {activeExp.tech.map((tech, index) => (
                                            <motion.span
                                                key={index}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.3 + (index * 0.1) }}
                                                className="px-4 py-1.5 bg-brand-blue/10 border border-brand-blue/20 text-brand-blue rounded-full text-sm font-medium"
                                            >
                                                {tech}
                                            </motion.span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WorkHistory;
