import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import MyStory from './components/MyStory';
import WorkHistory from './components/WorkHistory';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import WhyHireMe from './components/WhyHireMe';
import ScrollProgress from './components/ScrollProgress';
import ProjectDetails from './components/ProjectDetails';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => (
  <main className="relative z-10 overflow-hidden">
    <Hero />
    <MyStory />
    <WorkHistory />
    <Projects />
    <TechStack />
    <WhyHireMe />
  </main>
);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for smooth transition
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-16 h-16 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple blur-md"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollProgress />

      {!loading && (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectDetails />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
        </Routes>
      )}
    </>
  );
}

export default App;
