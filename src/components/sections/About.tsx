import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { GraduationCap, MapPin, Calendar, BookOpen, Target } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-dark-800/50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-heading font-bold mb-4 wavy-text"
          >
            {Array.from('About Me').map((char, i) => (
              <span key={i} style={{ display: 'inline-block', animation: `wave 1.2s infinite`, animationDelay: `${i * 0.08}s` }}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
          >
            Get to know me better - my journey, education, and what drives me in the world of technology.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Personal Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants} className="mb-8">
              <h3 className="text-2xl font-heading font-semibold mb-4 text-gray-900 dark:text-gray-100">
                Who I Am
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                {portfolioData.personalInfo.bio}
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Currently pursuing my passion for technology as a {portfolioData.education.currentYear} student, 
                I'm constantly exploring new technologies and building projects that challenge me to grow. 
                My goal is to become a well-rounded full-stack developer who can create meaningful solutions 
                that make a difference in people's lives.
              </p>
            </motion.div>

            {/* Personal Details */}
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="text-primary-600 dark:text-primary-400" size={20} />
                <span className="text-gray-700 dark:text-gray-300">
                  <strong>Location:</strong> {portfolioData.personalInfo.location}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="text-primary-600 dark:text-primary-400" size={20} />
                <span className="text-gray-700 dark:text-gray-300">
                  <strong>Status:</strong> {portfolioData.personalInfo.currentStatus}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Target className="text-primary-600 dark:text-primary-400" size={20} />
                <span className="text-gray-700 dark:text-gray-300">
                  <strong>Focus:</strong> Web Development & Data Analysis
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Education & Interests */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            className="space-y-8"
          >
            {/* Education Card */}
            <motion.div
              variants={itemVariants}
              className="card card-hover p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                  <GraduationCap className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-gray-100">
                  Education
                </h3>
              </div>
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                    {portfolioData.education.degree}
                  </h4>
                  <p className="text-primary-600 dark:text-primary-400 font-medium">
                    {portfolioData.education.institution}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {portfolioData.education.currentYear} • Expected {portfolioData.education.year}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Learning Interests */}
            <motion.div
              variants={itemVariants}
              className="card card-hover p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-secondary-100 dark:bg-secondary-900/30 rounded-lg">
                  <BookOpen className="text-secondary-600 dark:text-secondary-400" size={24} />
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-gray-100">
                  Currently Learning
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {portfolioData.learningInterests.map((interest, index) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ delay: index * 0.1 }}
                    className="skill-badge"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              variants={itemVariants}
              className="card card-hover p-6"
            >
              <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Certifications
              </h3>
              <div className="space-y-3">
                {portfolioData.certifications.map((cert, index) => (
                  <motion.a
                    key={index}
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    className="block p-3 bg-gray-50 dark:bg-dark-700 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-600 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">
                          {cert.title || `${cert.platform} Certificate`}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {cert.platform}
                        </p>
                      </div>
                      <span className="text-primary-600 dark:text-primary-400 text-sm">
                        View →
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
