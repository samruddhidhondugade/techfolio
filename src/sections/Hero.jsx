import { motion } from 'framer-motion';
import { HiArrowRight, HiDownload } from 'react-icons/hi';
import { FaBriefcase, FaClock, FaCode, FaHeart } from 'react-icons/fa';
import Button from '../components/Button';
import { portfolioConfig } from '../config/portfolio';
import { CodeSymbol, CircleShape, DottedPattern } from '../components/BackgroundShapes';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-brand-lightGray dark:bg-gray-900 pt-20"
    >
      {/* Background Blobs & Floating Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-brand-mustard/20 rounded-full filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-leafGreen/20 rounded-full filter blur-3xl opacity-30"></div>

        {/* Subtle Background Elements */}
        <DottedPattern className="top-24 right-12 text-brand-mustard/20" width={160} height={160} />
        <CircleShape className="top-1/4 left-1/4" size="w-12 h-12" delay={1} duration={7} />
        <CircleShape className="bottom-1/3 right-1/4" size="w-20 h-20" delay={3} duration={9} />
        <CodeSymbol symbol="</>" className="top-40 left-20 text-lg" delay={0.5} duration={6} />
        <CodeSymbol symbol="</>" className="bottom-32 right-1/3 text-xl" delay={2} duration={8} />
        <CodeSymbol symbol="=>" className="top-1/2 right-12 text-lg" delay={1.5} duration={5} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Hello Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-block px-4 py-2 bg-brand-mustard/20 text-black rounded-full text-sm font-semibold dark:text-white">
                👋 Hello There!
              </span>
            </motion.div>

            {/* Name with Yellow Highlight */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-4xl md:text-6xl font-bold font-poppins text-black dark:text-white leading-tight"
            >
              Hi, I'm{' '}
              <span className="text-brand-mustard">
                {portfolioConfig.personal.name.split(' ')[0]}
              </span>
              <br />
              {portfolioConfig.personal.name.split(' ').slice(1).join(' ')}
            </motion.h1>

            {/* Role Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-block px-4 py-2 bg-brand-deepGreen text-white rounded-full text-sm font-medium">
                {portfolioConfig.personal.role}
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-black/70 dark:text-gray-300 leading-relaxed"
            >
              {portfolioConfig.personal.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Button
                href="#projects"
                variant="primary"
                icon={HiArrowRight}
                iconPosition="right"
                className="text-lg px-8 py-4"
              >
                Explore My Work
              </Button>
              <Button
                href={portfolioConfig.personal.resumeUrl}
                variant="outline"
                icon={HiDownload}
                iconPosition="left"
                className="text-lg px-8 py-4 dark:text-white"
              >
                Download Resume
              </Button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-2 md:gap-x-8 pt-8 border-t border-black/10 dark:border-white/10 text-center"
            >
              {/* Stat 1 */}
              <div className="flex flex-col items-center text-center md:border-r border-black/10 dark:border-white/10 md:pr-4">
                <FaBriefcase className="text-brand-mustard text-xl md:text-2xl mb-2" />
                <span className="text-2xl md:text-3xl font-extrabold text-black dark:text-white font-poppins leading-none">5+</span>
                <span className="text-xs text-black/60 dark:text-gray-400 font-medium mt-2">Projects</span>
              </div>
              {/* Stat 2 */}
              <div className="flex flex-col items-center text-center md:border-r border-black/10 dark:border-white/10 md:pr-4">
                <FaClock className="text-brand-mustard text-xl md:text-2xl mb-2" />
                <span className="text-2xl md:text-3xl font-extrabold text-black dark:text-white font-poppins leading-none">1+</span>
                <span className="text-xs text-black/60 dark:text-gray-400 font-medium mt-2">Year Experience</span>
              </div>
              {/* Stat 3 */}
              <div className="flex flex-col items-center text-center md:border-r border-black/10 dark:border-white/10 md:pr-4">
                <FaCode className="text-brand-mustard text-xl md:text-2xl mb-2" />
                <span className="text-2xl md:text-3xl font-extrabold text-black dark:text-white font-poppins leading-none">10+</span>
                <span className="text-xs text-black/60 dark:text-gray-400 font-medium mt-2">Technologies</span>
              </div>
              {/* Stat 4 */}
              <div className="flex flex-col items-center text-center">
                <FaHeart className="text-brand-mustard text-xl md:text-2xl mb-2" />
                <span className="text-2xl md:text-3xl font-extrabold text-black dark:text-white font-poppins leading-none">100%</span>
                <span className="text-xs text-black/60 dark:text-gray-400 font-medium mt-2">Passion & Dedication</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            // initial={{ opacity: 0, scale: 0.8 }}
            // animate={{ opacity: 1, scale: 1 }}
            // transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-full max-w-[340px] sm:max-w-[440px] mx-auto md:ml-auto md:mr-12"
          >
            {/* Soft Floating Animation Wrapper */}
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{
                repeat: Infinity,
                repeatType: "mirror",
                duration: 4,
                ease: "easeInOut"
              }}
              className="relative"
            >
              {/* Pulsing Yellow Background Glow */}
              <div className="absolute -inset-4 bg-brand-mustard/20 rounded-[2.5rem] filter blur-3xl opacity-75 animate-pulse dark:bg-brand-mustard/15"></div>

              {/* Rotated Accent Background Shape */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-mustard/40 to-brand-leafGreen/40 rounded-[2.5rem] transform rotate-6 shadow-lg"></div>

              {/* Image Card Container with Gradient Border */}
              <div className="relative p-[3px] bg-gradient-to-br from-brand-mustard via-brand-leafGreen to-brand-deepGreen rounded-[2.5rem] shadow-2xl">
                {/* Inner Card Solid Background */}
                <div className="relative bg-white dark:bg-gray-800 rounded-[2.4rem] p-4 sm:p-5">
                  {/* Subtle Inner Border Frame */}
                  <div className="aspect-square rounded-[2rem] overflow-hidden border border-brand-mustard/20 dark:border-gray-700/50 shadow-inner">
                    <img
                      src="/Images/samruddhiii.png"
                      alt="Profile"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-110"
                      loading="eager"
                    />
                  </div>
                </div>

              </div>

            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex justify-center mt-4"
            >
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2
                  bg-green-50 dark:bg-green-900/20
                  text-green-700 dark:text-green-400
                  border border-green-100 dark:border-green-800
                  rounded-full shadow-sm
                  text-xs sm:text-sm font-medium
                  whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Available for Opportunities
              </div>
            </motion.div>
          </motion.div>


        </div>
      </div>
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute right-4 sm:right-6 md:right-8 lg:right-12 bottom-8 md:bottom-10 hidden sm:flex flex-col items-center gap-1 text-black/50 dark:text-white/50"
      >
        <span className="text-xs font-medium tracking-wide">

        </span>

        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-xl text-brand-mustard"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
};

export default Hero;
