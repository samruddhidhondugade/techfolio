import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import { portfolioConfig } from '../config/portfolio';
import { DottedPattern, CircleShape, YellowGradient } from '../components/BackgroundShapes';

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="projects" className="py-10 bg-white dark:bg-gray-800 relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <DottedPattern className="top-10 left-10 text-brand-mustard/20" width={140} height={140} />
        <CircleShape className="bottom-12 right-12" size="w-16 h-16" delay={1} duration={7} />
        <YellowGradient className="right-1/4 bottom-1/4" size="w-72 h-72" opacity="opacity-20 dark:opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="My Work"
          title="Featured Projects"
          description="Real-world applications built with modern technologies."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
        >
          {portfolioConfig.projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <Card className="group p-0 overflow-hidden h-full flex flex-col hover:shadow-2xl transition-shadow duration-300">
                {/* Project Image */}
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {project.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-brand-mustard text-black text-xs font-semibold rounded-full">
                      Featured
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold font-poppins mb-2 text-black dark:text-white group-hover:text-brand-mustard transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-black/70 dark:text-gray-300 mb-4 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="
                              px-3 py-1.5
                              bg-gray-100 dark:bg-gray-700
                              text-gray-700 dark:text-gray-200
                              text-xs font-medium
                              rounded-full
                              border border-gray-200 dark:border-gray-600
                              transition-colors
                              duration-300
                              hover:border-brand-mustard
                              hover:bg-brand-mustard/10
                            "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4 mt-auto border-t border-gray-100 dark:border-gray-700">

                    {/* GitHub */}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                                  inline-flex items-center gap-2
                                  text-sm font-semibold
                                  text-black dark:text-white
                                  hover:text-brand-mustard
                                  transition-colors duration-300
                                "
                      >
                        <FaGithub size={17} />
                        GitHub
                        <FaExternalLinkAlt size={11} />
                      </a>
                    )}

                    {/* Live Demo */}

                  </div>

                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
