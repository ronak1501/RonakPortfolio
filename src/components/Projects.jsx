import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
    {
        id: "fundiq",
        title: "FundIQ",
        description: "AI-powered Mutual Fund Intelligence Platform",
        longDesc: "Transforming raw market data into actionable insights for investors. Integrates predictive modeling and risk profiling to build personalized portfolios.",
        tech: ["React", "Node.js", "OpenAI API", "Tailwind CSS"],
        liveUrl: "https://fund-iq-steel.vercel.app/login",
        githubUrl: "https://github.com/ronak1501/FundIQ"
    },
    {
        id: "investorpulse",
        title: "InvestorPulse",
        description: "Market Sentiment & Portfolio Insight Engine",
        longDesc: "A real-time analytics dashboard that monitors market trends and investor sentiment to provide predictive financial decisions.",
        tech: ["Next.js", "Python", "FastAPI", "MongoDB"],
        liveUrl: "https://investor-pulse-dusky.vercel.app/login",
        githubUrl: "https://github.com/ronak1501/InvestorPulse"
    }
];

const ProjectCard = ({ project, index }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [10, -10]);
    const rotateY = useTransform(x, [-100, 100], [-10, 10]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        x.set(e.clientX - centerX);
        y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            style={{ perspective: 1000 }}
            className="relative group h-[450px]"
        >
            <motion.div
                style={{ rotateX, rotateY }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="w-full h-full relative preserve-3d transition-transform duration-200 ease-linear"
            >
                {/* Animated Gradient Border Layer */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-blue via-transparent to-brand-purple p-[2px] opacity-70 group-hover:opacity-100 transition-opacity">
                    <div className="absolute inset-0 blur-xl bg-gradient-to-br from-brand-blue to-brand-purple opacity-0 group-hover:opacity-30 transition-opacity" />

                    {/* Inner Content Layer */}
                    <div className="w-full h-full bg-brand-dark/95 backdrop-blur-xl rounded-[22px] flex flex-col p-8 overflow-hidden relative group-hover:bg-brand-dark/90 transition-colors">

                        <div className="flex justify-between items-start mb-6">
                            <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                                {project.title}
                            </h3>
                            <ArrowUpRight size={28} className="text-brand-blue opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                        </div>

                        <p className="text-xl text-brand-purple font-medium mb-4">
                            {project.description}
                        </p>

                        <p className="text-slate-400 font-light leading-relaxed mb-auto">
                            {project.longDesc}
                        </p>

                        <div className="mt-8">
                            <div className="flex flex-wrap gap-2 mb-8">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 text-slate-300 rounded-lg text-sm font-mono backdrop-blur-md">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex-1 py-3 bg-brand-blue hover:bg-blue-600 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                                >
                                    <ExternalLink size={18} />
                                    Live Preview
                                </a>
                                <Link
                                    to={`/project/${project.id}`}
                                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-brand-purple border border-brand-purple/20 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                                >
                                    View Details <ChevronRight size={18} />
                                </Link>
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                                >
                                    <Github size={18} />
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="py-32 bg-brand-dark relative z-10">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light">
                        Building intelligent applications that bridge the gap between complex financial data and intuitive user experiences.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
