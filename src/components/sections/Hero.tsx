import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Mail, Github, Linkedin, Code } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import ProfileImage from '../ProfileImage';

const Hero = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const texts = [
    'Problem Solver',
    'Code Enthusiast',
    'Data Analyst',
    'Future Innovator'
  ];

  useEffect(() => {
    const currentText = texts[currentTextIndex];
    
    if (!isDeleting) {
      if (displayText.length < currentText.length) {
        const timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (displayText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      }
    }
  }, [displayText, isDeleting, currentTextIndex, texts]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 via-secondary-50/20 to-accent-50/30 dark:from-primary-900/20 dark:via-secondary-900/15 dark:to-accent-900/20 animate-gradient-xy" />
        
        {/* Floating orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full blur-3xl opacity-60 animate-pulse-slow"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-secondary-400 to-accent-400 rounded-full blur-3xl opacity-60 animate-pulse-slow"
        />
        
        {/* Additional floating elements */}
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/3 right-1/4 w-16 h-16 bg-accent-300 rounded-full blur-2xl opacity-40"
        />
        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
            rotate: [360, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/3 left-1/4 w-20 h-20 bg-primary-300 rounded-full blur-2xl opacity-40"
        />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] dark:bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)]" />
      </div>



      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-400/20 via-transparent to-secondary-400/20 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-4"
            >
              <span className="text-primary-600 dark:text-primary-400 font-medium">
                Welcome, I'm
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-4"
            >
              <span className="gradient-text">
                {portfolioData.personalInfo.name.split(' ')[0]}
              </span>
              <br />
              <span className="text-gray-900 dark:text-gray-100">
                {portfolioData.personalInfo.name.split(' ').slice(1).join(' ')}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mb-6"
            >
              <h2 className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-2">
                I'm a{' '}
                <span className="text-primary-600 dark:text-primary-400 font-medium">
                  {displayText}
                  <span className="animate-pulse">|</span>
                </span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
                {portfolioData.personalInfo.bio}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="btn-primary flex items-center justify-center space-x-2 glass-effect neon-glow shimmer-effect"
              >
                <Mail size={20} className="animate-bounce-slow" />
                <span>Get In Touch</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('projects')}
                className="btn-primary flex items-center justify-center space-x-2 glass-effect neon-glow shimmer-effect"
              >
                <Code size={20} className="animate-spin-slow" />
                <span>View Projects</span>
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex justify-center lg:justify-start space-x-4"
            >
              <motion.a
                whileHover={{ scale: 1.1, y: -2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href={portfolioData.contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-effect text-primary-600 dark:text-primary-400 hover:text-secondary-600 dark:hover:text-secondary-400 hover:bg-white/20 dark:hover:bg-dark-700/50 transition-all duration-300 neon-glow"
              >
                <Github size={20} className="animate-float" />
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.1, y: -2, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                href={portfolioData.contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-effect text-primary-600 dark:text-primary-400 hover:text-secondary-600 dark:hover:text-secondary-400 hover:bg-white/20 dark:hover:bg-dark-700/50 transition-all duration-300 neon-glow"
              >
                <Linkedin size={20} className="animate-float" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-end"
          >
            <ProfileImage 
              imageSrc="/src/assets/profile.jpg"
              altText={`${portfolioData.personalInfo.name} - Profile Picture`}
              size="xl"
            />
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.button
          animate={{ 
            y: [0, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => scrollToSection('about')}
          className="p-3 glass-effect neon-glow hover-lift"
        >
          <ChevronDown size={24} className="text-primary-600 dark:text-primary-400 animate-bounce-slow" />
        </motion.button>
        
        {/* Scroll text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="text-center text-sm text-primary-600 dark:text-primary-400 mt-2 font-mono"
        >
          Scroll to explore
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Hero;
