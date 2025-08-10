import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Code, Database, Palette, Wrench, Globe } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const Skills = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Skills', icon: Code },
    { id: 'frontend', name: 'Frontend', icon: Globe },
    { id: 'backend', name: 'Backend', icon: Code },
    { id: 'databases', name: 'Databases', icon: Database },
    { id: 'styling', name: 'Styling', icon: Palette },
    { id: 'tools', name: 'Tools', icon: Wrench },
  ];

  const filteredSkills = selectedCategory === 'all' 
    ? portfolioData.skills 
    : portfolioData.skills.filter(skill => skill.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const progressVariants = {
    hidden: { width: 0 },
    visible: (proficiency: number) => ({
      width: `${proficiency}%`,
      transition: { duration: 1, delay: 0.5 },
    }),
  };

  return (
    <section id="skills" className="section-padding">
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
            className="text-3xl md:text-4xl font-heading font-bold mb-4 animate-gradient-x bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent"
          >
            My Skills
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
          >
            A comprehensive overview of my technical skills and proficiency levels across different technologies.
          </motion.p>
        </motion.div>

        {/* Marquee Skills */}
        <div className="overflow-hidden whitespace-nowrap mb-8">
          <div className="inline-block animate-gradient-x" style={{ animation: 'marquee 18s linear infinite' }}>
            {portfolioData.skills.map((skill, idx) => (
              <span key={skill.name} className="mx-8 text-xl font-bold text-primary-600 dark:text-primary-400 hover:text-secondary-500 transition-colors duration-200 cursor-pointer">
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.id}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-700'
                }`}
              >
                <Icon size={18} />
                <span>{category.name}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="card card-hover p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {skill.name}
                </h3>
                <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                  {skill.proficiency}%
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2 mb-4">
                <motion.div
                  custom={skill.proficiency}
                  variants={progressVariants}
                  className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full"
                />
              </div>
              
              {/* Category Badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  {skill.category}
                </span>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < Math.floor(skill.proficiency / 20)
                          ? 'bg-primary-500'
                          : 'bg-gray-300 dark:bg-dark-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {portfolioData.skills.length}
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              Total Skills
            </div>
          </motion.div>
          
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">
              {Math.round(portfolioData.skills.reduce((acc, skill) => acc + skill.proficiency, 0) / portfolioData.skills.length)}%
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              Average Proficiency
            </div>
          </motion.div>
          
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              {portfolioData.skills.filter(skill => skill.proficiency >= 80).length}
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              Expert Level
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
