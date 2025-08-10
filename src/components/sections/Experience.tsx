import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const Experience = () => {
  const { ref, isVisible } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="section-padding">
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
            My <span className="gradient-text">Experience</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
          >
            My journey in technology and software development, showcasing my growth and achievements.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-secondary-500 hidden lg:block" />

          <div className="space-y-12">
            {portfolioData.experience.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 top-6 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-dark-900 hidden lg:block" />
                
                <div className="lg:ml-16">
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="card card-hover p-6"
                  >
                    {/* Header */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div className="flex items-center space-x-3 mb-2 lg:mb-0">
                        <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                          <Briefcase className="text-primary-600 dark:text-primary-400" size={20} />
                        </div>
                        <div>
                          <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-gray-100 bounce-text">
                            {exp.role}
                          </h3>
                          <p className="text-primary-600 dark:text-primary-400 font-medium">
                            {exp.company}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Calendar size={16} />
                          <span>{exp.duration}</span>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center">
                        <Award className="text-primary-600 dark:text-primary-400 mr-2" size={18} />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                            <span className="text-primary-500 mr-2 mt-1">•</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="tech-badge"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          <motion.div
            variants={itemVariants}
            className="card card-hover p-6"
          >
            <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Current Focus
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              As a student developer, I'm actively focused on:
            </p>
            <ul className="space-y-2">
              <li className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                <span className="text-primary-500 mr-2 mt-1">•</span>
                Building practical projects to strengthen my portfolio
              </li>
              <li className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                <span className="text-primary-500 mr-2 mt-1">•</span>
                Learning modern web development technologies
              </li>
              <li className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                <span className="text-primary-500 mr-2 mt-1">•</span>
                Improving problem-solving skills through coding challenges
              </li>
              <li className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                <span className="text-primary-500 mr-2 mt-1">•</span>
                Contributing to open-source projects
              </li>
            </ul>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="card card-hover p-6"
          >
            <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Future Goals
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              My aspirations for the coming years:
            </p>
            <ul className="space-y-2">
              <li className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                <span className="text-secondary-500 mr-2 mt-1">•</span>
                Secure internships and entry-level positions in software development
              </li>
              <li className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                <span className="text-secondary-500 mr-2 mt-1">•</span>
                Master full-stack development with modern frameworks
              </li>
              <li className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                <span className="text-secondary-500 mr-2 mt-1">•</span>
                Develop expertise in cloud computing and DevOps
              </li>
              <li className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                <span className="text-secondary-500 mr-2 mt-1">•</span>
                Contribute to meaningful projects that solve real-world problems
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
