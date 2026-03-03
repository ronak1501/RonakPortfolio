import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Github, Linkedin, FileText, ChevronDown } from 'lucide-react';

const Hero = () => {
    const name = "Ronak Saini";

    const containerVars = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.3 }
        }
    };

    const letterVars = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring", damping: 12, stiffness: 200 }
        }
    };

    const elementVars = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-purple/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />

            {/* Grid Pattern Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
                <motion.div
                    variants={containerVars}
                    initial="hidden"
                    animate="visible"
                    className="flex mb-4"
                >
                    {name.split("").map((char, index) => (
                        <motion.span
                            key={index}
                            variants={letterVars}
                            className={`text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight ${char === ' ' ? 'mr-4' : ''}`}
                        >
                            {char}
                        </motion.span>
                    ))}
                </motion.div>

                <motion.h2
                    initial="hidden"
                    animate="visible"
                    variants={elementVars}
                    className="text-2xl md:text-4xl font-semibold mb-6 text-gradient"
                >
                    AI-Driven Full Stack Developer
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12 font-light"
                >
                    Building Intelligent Systems That Simplify Complex Decisions
                </motion.p>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.2, delayChildren: 1.8 }
                        }
                    }}
                    className="flex flex-wrap justify-center gap-4"
                >
                    <motion.a
                        href="#projects"
                        variants={elementVars}
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 bg-brand-blue hover:bg-blue-600 text-white rounded-full font-medium transition-colors flex items-center gap-2"
                    >
                        View Projects
                    </motion.a>

                    <motion.a
                        href="https://github.com/ronak1501"
                        target="_blank"
                        rel="noreferrer"
                        variants={elementVars}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 glass-panel hover:bg-white/10 text-white rounded-full font-medium transition-colors flex items-center gap-2"
                    >
                        <Github size={20} />
                        GitHub
                    </motion.a>

                    <motion.a
                        href="https://www.linkedin.com/in/ronak1501/"
                        target="_blank"
                        rel="noreferrer"
                        variants={elementVars}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 glass-panel hover:bg-white/10 text-white rounded-full font-medium transition-colors flex items-center gap-2"
                    >
                        <Linkedin size={20} />
                        LinkedIn
                    </motion.a>

                    <motion.a
                        href="/CV.pdf"
                        download="Ronak_Saini_CV.pdf"
                        variants={elementVars}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 border border-white/20 hover:border-brand-purple hover:bg-brand-purple/10 text-white rounded-full font-medium transition-all flex items-center gap-2"
                    >
                        <FileText size={20} />
                        Resume
                    </motion.a>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce"
            >
                <span className="text-xs text-slate-500 uppercase tracking-widest mb-2">Scroll</span>
                <ChevronDown size={20} className="text-slate-400" />
            </motion.div>
        </section>
    );
};

export default Hero;
