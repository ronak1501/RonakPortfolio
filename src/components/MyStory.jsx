import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const storyItems = [
    "Started in Healthcare UX — learning how users navigate complex systems and where they struggle.",
    "Transitioned into the Mutual Fund industry, working directly with investors and understanding real-world financial decision behavior.",
    "Discovered a consistent gap: Investors don't lack data — they lack clarity.",
    "Shifted into full-stack development to build intelligent financial tools like FundIQ and InvestorPulse, transforming raw market data into actionable insights.",
    "Today, I build AI-powered web applications at the intersection of domain expertise and engineering — where technology solves practical decision-making problems."
];

const MyStory = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const pathHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="about" className="py-32 bg-brand-dark relative" ref={containerRef}>
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
                        <span className="text-gradient">From Healthcare UX</span>
                        <br />
                        to Intelligent Systems
                    </h2>
                    <div className="w-24 h-1 bg-brand-blue mx-auto rounded-full mb-20" />
                </motion.div>

                <div className="relative flex">
                    {/* Left Timeline Line */}
                    <div className="w-1 bg-white/10 absolute left-4 md:left-1/2 top-0 bottom-0 transform -translate-x-1/2 rounded-full overflow-hidden">
                        <motion.div
                            className="w-full bg-gradient-to-b from-brand-blue to-brand-purple rounded-full"
                            style={{ height: pathHeight }}
                        />
                    </div>

                    <div className="w-full">
                        {storyItems.map((item, index) => {
                            const isEven = index % 2 === 0;

                            return (
                                <div
                                    key={index}
                                    className={`relative flex items-center mb-16 md:mb-24 w-full
                    ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}
                  `}
                                >
                                    {/* Glowing Node */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true, margin: "-50px" }}
                                        transition={{ type: "spring", bounce: 0.5 }}
                                        className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-brand-dark border-4 border-brand-blue transform -translate-x-1/2 z-10"
                                        style={{
                                            boxShadow: "0 0 20px 2px rgba(59, 130, 246, 0.5)"
                                        }}
                                    />

                                    {/* Content Container */}
                                    <div className={`w-full pl-12 md:pl-0 md:w-1/2 flex ${isEven ? 'md:justify-start md:pl-16' : 'md:justify-end md:pr-16'}`}>
                                        <motion.div
                                            initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, margin: "-50px" }}
                                            transition={{ duration: 0.5, ease: "easeOut" }}
                                            className="glass-panel p-6 md:p-8 rounded-2xl w-full max-w-lg hover:border-brand-blue/30 transition-colors"
                                        >
                                            <p className="text-lg text-slate-300 leading-relaxed font-light">
                                                {item}
                                            </p>
                                        </motion.div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MyStory;
