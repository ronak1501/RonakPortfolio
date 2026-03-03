import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Server, Database, Activity, ShieldCheck, LayoutDashboard } from 'lucide-react';

const projectData = {
    fundiq: {
        title: "FundIQ — AI-Powered Mutual Fund Intelligence Platform",
        subtitle: "Real-Time Portfolio Tracking with Smart Suggestions Engine",
        description: "FundIQ is a full-stack intelligent portfolio management system designed to simplify mutual fund investing through automation, caching architecture, and AI-driven insights.\n\nUnlike traditional trackers, FundIQ combines performance computation, intelligent caching, and AI-based portfolio analysis into a seamless experience.",
        featuresList: [
            "Add and track mutual fund holdings",
            "Automatically fetch and cache full historical NAV data",
            "Calculate real-time portfolio value, XIRR, and CAGR",
            "Receive AI-powered diversification and growth suggestions",
            "Instantly deep-link into recommended fund investments"
        ],
        keyFeatures: [
            { text: "JWT-based Authentication System", icon: <ShieldCheck className="text-brand-purple" size={24} /> },
            { text: "Automatic NAV History Caching (24h sync logic)", icon: <Database className="text-brand-blue" size={24} /> },
            { text: "Real-Time XIRR & CAGR Calculation Engine", icon: <Activity className="text-green-400" size={24} /> },
            { text: "AI Suggestion Engine with Deep Linking", icon: <Server className="text-purple-400" size={24} /> },
            { text: "Smart Add-Fund Workflow (Auto Search + Auto Select)", icon: <CheckCircle2 className="text-blue-400" size={24} /> },
            { text: "MongoDB + In-Memory Fallback Architecture", icon: <Database className="text-green-500" size={24} /> },
            { text: "Portfolio Allocation & Performance Charts", icon: <LayoutDashboard className="text-orange-400" size={24} /> }
        ],
        techStack: ["React", "Node.js", "Express", "MongoDB Atlas", "JWT", "bcrypt", "Axios", "mfapi.in", "react-chartjs-2", "Context API"],
        architecture: {
            title: "MERN-based Architecture with:",
            points: [
                "REST API + JWT authentication",
                "Intelligent NAV caching system",
                "Parallel API fetching",
                "XIRR calculation logic",
                "Smart routing with query-based deep linking",
                "In-memory fallback mode for resilience"
            ]
        },
        positioning: {
            title: "How FundIQ Makes You Look Strong",
            points: [
                "Authentication implementation",
                "Backend API design",
                "Database modeling",
                "Caching strategy",
                "Financial math logic (XIRR/CAGR)",
                "AI recommendation system",
                "UX optimization with deep linking",
                "External API integration"
            ]
        },
        color: "from-brand-blue to-cyan-400",
        image: "/FundIQ.png"
    },
    investorpulse: {
        title: "InvestorPulse — Intelligent VRM Dashboard",
        subtitle: "Enterprise-Grade Mutual Fund Relationship Management Platform",
        description: "InvestorPulse is a full-stack, enterprise-ready Mutual Fund & Investor Relationship Management dashboard built for wealth management firms and financial distributors.\n\nIt replaces manual spreadsheets and disconnected workflows with a secure, real-time, insight-driven system. Unlike traditional dashboards, InvestorPulse surfaces actionable intelligence — not just raw financial data.",
        featuresList: [
            "Track investor portfolios",
            "Monitor SIP schedules",
            "Detect panic-selling risk",
            "Receive redemption alerts",
            "Sync live NAV market data",
            "Upload and process investor CSV/Excel files automatically"
        ],
        keyFeatures: [
            { text: "Panic Risk Engine with visual risk gauges", icon: <Activity className="text-red-400" size={24} /> },
            { text: "SIP Alerts & Upcoming SIP tracking", icon: <CheckCircle2 className="text-brand-blue" size={24} /> },
            { text: "Redemption Alerts system", icon: <Activity className="text-orange-400" size={24} /> },
            { text: "Live NAV Market Sync (CSV-based ingestion)", icon: <Database className="text-brand-purple" size={24} /> },
            { text: "Role-Based Access with Row-Level Security", icon: <ShieldCheck className="text-green-400" size={24} /> },
            { text: "Interactive NAV & Portfolio charts", icon: <LayoutDashboard className="text-blue-400" size={24} /> },
            { text: "Auth system (Login, Register, Password Reset)", icon: <ShieldCheck className="text-brand-purple" size={24} /> }
        ],
        techStack: ["Next.js 15", "React 19", "TypeScript", "Supabase (PostgreSQL + Auth + RLS)", "Recharts", "Tailwind CSS v4", "XLSX", "date-fns"],
        architecture: {
            title: "Full-stack App Router architecture with:",
            points: [
                "Server Components",
                "API Routes",
                "Auth Middleware",
                "Supabase SSR integration",
                "Role-based data isolation"
            ]
        },
        positioning: {
            title: "Business Impact Focus",
            points: [
                "Reduce investor churn using early risk detection",
                "Improve SIP retention and revenue predictability",
                "Eliminate spreadsheet-based operations",
                "Scale securely across multiple relationship managers",
                "Transform raw NAV data into decision-ready insights"
            ]
        },
        color: "from-brand-purple to-pink-500",
        image: "/InvestorPulse.png"
    }
};

const ProjectDetails = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (id && projectData[id]) {
            setData(projectData[id]);
        }
    }, [id]);

    if (!data) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-brand-dark pt-32">
                <div className="text-center">
                    <h2 className="text-2xl text-white mb-4">Project Not Found</h2>
                    <Link to="/" className="text-brand-blue hover:underline">Return Home</Link>
                </div>
            </div>
        );
    }

    return (
        <section className="min-h-screen pt-32 pb-24 bg-brand-dark relative z-10">
            {/* Dynamic Background Glow */}
            <div className={`absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br ${data.color} opacity-10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none`} />

            <div className="max-w-5xl mx-auto px-6 w-full relative z-10">
                <Link to="/">
                    <motion.button
                        whileHover={{ x: -5 }}
                        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-12 glass-panel px-6 py-3 rounded-full"
                    >
                        <ArrowLeft size={20} />
                        Back to Portfolio
                    </motion.button>
                </Link>

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-20 text-center"
                >
                    <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${data.color} mb-6 tracking-tight leading-tight`}>
                        {data.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto">
                        {data.subtitle}
                    </p>
                </motion.div>

                {/* Feature Image Area */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-full glass-panel rounded-[32px] border border-white/10 flex items-center justify-center mb-24 overflow-hidden relative group"
                >
                    <img
                        src={data.image}
                        alt={data.title}
                        className="w-full h-auto object-cover rounded-[32px] z-10 relative"
                    />
                    {/* Soft decorative background inside the image box */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${data.color} opacity-[0.03] group-hover:opacity-[0.05] transition-opacity`} />
                </motion.div>

                {/* Description & Core Features Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <div className="w-8 h-1 bg-brand-blue rounded-full" />
                            Overview
                        </h3>
                        <div className="prose prose-invert">
                            {data.description.split('\n\n').map((para, i) => (
                                <p key={i} className="text-slate-300 text-lg font-light leading-relaxed mb-6">{para}</p>
                            ))}

                            <ul className="space-y-4 mt-8 bg-white/5 p-6 rounded-2xl border border-white/5">
                                <li className="font-medium text-white mb-2">The platform enables users to:</li>
                                {data.featuresList.map((f, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-300">
                                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-purple flex-shrink-0" />
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    {/* Architecture Box */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-panel p-8 md:p-10 rounded-[32px] border border-brand-blue/20 bg-brand-blue/5 h-fit relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue opacity-10 rounded-bl-[100px] pointer-events-none" />

                        <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">
                            Architecture Highlight
                        </h3>
                        <p className="text-brand-blue font-medium mb-6">{data.architecture.title}</p>
                        <ul className="space-y-4">
                            {data.architecture.points.map((pt, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-300">
                                    <Server size={18} className="text-slate-500" />
                                    {pt}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Animated Feature Grid */}
                <div className="mb-24">
                    <h3 className="text-3xl font-bold text-white mb-10 text-center">System Capabilities</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data.keyFeatures.map((feat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-panel p-6 rounded-2xl flex flex-col gap-4 hover:border-brand-blue/30 transition-colors group"
                            >
                                <div className="p-3 bg-white/5 rounded-xl w-fit group-hover:scale-110 transition-transform">
                                    {feat.icon}
                                </div>
                                <p className="text-slate-200 font-medium">{feat.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Technical Arsenal & Impact Positioning */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
                    {/* Tech Stack Box */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass-panel p-10 rounded-[32px]"
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">Tech Stack</h3>
                        <div className="flex flex-wrap gap-3">
                            {data.techStack.map((tech, i) => (
                                <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 text-slate-300 rounded-full text-sm font-medium hover:bg-white/10 transition-colors cursor-crosshair">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Recruiter / Positioning Box */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="glass-panel p-10 rounded-[32px] border border-brand-purple/20 bg-brand-purple/5 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-purple to-transparent" />

                        <h3 className="text-2xl font-bold text-white mb-6">
                            {data.positioning.title}
                        </h3>
                        <div className="space-y-4">
                            {data.positioning.points.map((point, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <CheckCircle2 size={20} className="text-brand-purple flex-shrink-0 mt-0.5" />
                                    <span className="text-slate-300">{point}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default ProjectDetails;
