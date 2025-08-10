import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Github, ExternalLink, Code, Eye, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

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

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.2 },
    },
  };

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-dark-800/50">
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
            className="text-3xl md:text-4xl font-heading font-bold mb-4"
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
          >
            A showcase of my recent projects that demonstrate my skills in problem-solving, coding, and creating meaningful applications.
          </motion.p>
        </motion.div>

        {/* Marquee Projects */}
        <div className="overflow-hidden whitespace-nowrap mb-8">
          <div className="inline-block marquee" style={{ minWidth: '200%', whiteSpace: 'nowrap' }}>
            {portfolioData.projects.map((project, idx) => (
              <span key={project.name} className="mx-8 text-xl font-bold text-secondary-600 dark:text-secondary-400 hover:text-primary-500 transition-colors duration-200 cursor-pointer">
                {project.name}
              </span>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.name}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="card card-hover overflow-hidden"
            >
              {/* Project Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 flex items-center justify-center">
                <Code size={64} className="text-primary-600 dark:text-primary-400" />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className={`text-xl font-heading font-semibold text-gray-900 dark:text-gray-100 mb-3${['MBTI Personality Test', 'Canteen Management System'].includes(project.name) ? '' : ' bounce-text'}`}>
                  {project.name}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Technology Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="tech-badge"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedProject(index)}
                    className="flex-1 btn-secondary flex items-center justify-center space-x-2"
                  >
                    <Eye size={18} />
                    <span>View Details</span>
                  </motion.button>
                  
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline flex items-center justify-center space-x-2"
                  >
                    <Github size={18} />
                    <span>Code</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-white dark:bg-dark-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {selectedProject !== null && (
                  <div className="p-6">
                    {/* Modal Header */}
                    <div className="flex items-center justify-between mb-6">
                      <h2 className={`text-2xl font-heading font-bold text-gray-900 dark:text-gray-100${['MBTI Personality Test', 'Canteen Management System'].includes(portfolioData.projects[selectedProject].name) ? '' : ' bounce-text'}`}>
                        {portfolioData.projects[selectedProject].name}
                      </h2>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedProject(null)}
                        className="p-2 rounded-lg bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-600 transition-colors duration-200"
                      >
                        <X size={20} />
                      </motion.button>
                    </div>

                    {/* Project Image */}
                    <div className="h-64 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 rounded-lg flex items-center justify-center mb-6">
                      <Code size={80} className="text-primary-600 dark:text-primary-400" />
                    </div>

                    {/* Project Description */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        About This Project
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {portfolioData.projects[selectedProject].description}
                      </p>
                    </div>

                    {/* Technology Stack */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        Technologies Used
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {portfolioData.projects[selectedProject].technologies.map((tech) => (
                          <span
                            key={tech}
                            className="tech-badge"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Features */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        Key Features
                      </h3>
                      <div className="space-y-4">
                        {Object.entries(portfolioData.projects[selectedProject].keyFeatures).map(([category, features]) => (
                          <div key={category}>
                            <h4 className="font-medium text-primary-600 dark:text-primary-400 mb-2">
                              {category}
                            </h4>
                            <ul className="space-y-1">
                              {features.map((feature, index) => (
                                <li key={index} className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                                  <span className="text-primary-500 mr-2">•</span>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={portfolioData.projects[selectedProject].githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex items-center justify-center space-x-2 flex-1"
                      >
                        <Github size={20} />
                        <span>View on GitHub</span>
                      </motion.a>
                      
                      {portfolioData.projects[selectedProject].liveUrl && (
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={portfolioData.projects[selectedProject].liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline flex items-center justify-center space-x-2 flex-1"
                        >
                          <ExternalLink size={20} />
                          <span>Live Demo</span>
                        </motion.a>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
