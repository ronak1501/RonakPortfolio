import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, CheckCircle2 } from 'lucide-react';

const WhyHireMe = () => {
    const points = [
        "A developer who understands users",
        "A problem-solver with market insight",
        "An engineer who builds with purpose"
    ];

    return (
        <section id="contact" className="py-32 bg-brand-dark relative z-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass-panel p-10 md:p-16 rounded-[40px] text-center overflow-hidden relative border border-white/20"
                >
                    {/* Glowing Animated Background Overlay */}
                    <motion.div
                        animate={{
                            rotate: [0, 360],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(59,130,246,0.2)_360deg)] opacity-50 z-0 pointer-events-none"
                    />

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold mb-8">
                            Why <span className="text-gradient">Hire Me?</span>
                        </h2>

                        <div className="text-lg md:text-xl text-slate-300 font-light space-y-6 mb-12 text-left md:text-center mx-auto max-w-2xl">
                            <p>
                                I bring a rare combination of <span className="text-brand-blue font-semibold">domain expertise</span> and <span className="text-brand-purple font-semibold">engineering capability</span>.
                            </p>
                            <p>
                                Having worked directly with investors in financial markets, I understand real-world decision-making challenges — not just technical implementation.
                            </p>
                            <p>
                                As a full-stack developer building AI-powered systems, I transform complex data into intelligent, user-focused applications that create measurable impact.
                            </p>
                        </div>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16">
                            <div className="text-left w-full md:w-auto">
                                <p className="text-white font-medium mb-4 text-center md:text-left">When you hire me, you gain:</p>
                                <div className="space-y-3">
                                    {points.map((point, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.2 + (index * 0.1) }}
                                            className="flex items-center gap-3 text-brand-blue/90"
                                        >
                                            <CheckCircle2 size={20} className="text-brand-purple" />
                                            <span className="text-slate-200">{point}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="mailto:someone@example.com?subject=Opportunity Discussion"
                                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-blue to-brand-purple text-white rounded-full font-bold shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.5)] transition-shadow flex items-center justify-center gap-2 group"
                            >
                                <Mail size={20} className="group-hover:animate-pulse" />
                                Hire Me
                            </motion.a>

                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="https://www.linkedin.com/in/ronak1501/"
                                target="_blank"
                                rel="noreferrer"
                                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-medium transition-colors border border-white/10 flex items-center justify-center gap-2"
                            >
                                <Linkedin size={20} />
                                LinkedIn
                            </motion.a>

                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="https://github.com/ronak1501"
                                target="_blank"
                                rel="noreferrer"
                                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-medium transition-colors border border-white/10 flex items-center justify-center gap-2"
                            >
                                <Github size={20} />
                                GitHub
                            </motion.a>
                        </div>
                    </div>
                </motion.div>
            </div>

            <footer className="text-center mt-24 text-slate-500 font-light text-sm">
                <p>&copy; {new Date().getFullYear()} Ronak Saini. Designed with Intention.</p>
            </footer>
        </section>
    );
};

export default WhyHireMe;
