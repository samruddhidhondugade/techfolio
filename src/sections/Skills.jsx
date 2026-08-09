import { motion } from 'framer-motion';
import { portfolioConfig } from '../config/portfolio';
import { useRef, useState, useEffect } from 'react';
import { skills, highlights } from '../data/skills';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { DottedPattern, CodeSymbol, YellowGradient } from '../components/BackgroundShapes';

const Skills = () => {
  const scrollRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);
  const [totalDots, setTotalDots] = useState(1);

  const scrollSkills = (direction) => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;

    container.scrollBy({
      left:
        direction === 'left'
          ? -container.clientWidth
          : container.clientWidth,
      behavior: 'smooth',
    });
  };

  const scrollToDot = (index) => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;

    const maxScrollLeft =
      container.scrollWidth - container.clientWidth;

    const targetPosition = Math.min(
      index * container.clientWidth,
      maxScrollLeft
    );

    container.scrollTo({
      left: targetPosition,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    const updateDots = () => {
      const {
        scrollWidth,
        clientWidth,
        scrollLeft,
      } = container;

      const pages =
        Math.ceil(
          (scrollWidth - clientWidth) / clientWidth
        ) + 1;

      setTotalDots(Math.max(1, pages));

      const currentPage =
        Math.round(scrollLeft / clientWidth);

      setActiveDot(
        Math.min(
          currentPage,
          Math.max(0, pages - 1)
        )
      );
    };

    updateDots();

    container.addEventListener(
      'scroll',
      updateDots
    );

    window.addEventListener(
      'resize',
      updateDots
    );

    return () => {
      container.removeEventListener(
        'scroll',
        updateDots
      );

      window.removeEventListener(
        'resize',
        updateDots
      );
    };
  }, [skills]);

  return (
    <section id="skills"
      className="py-16 bg-white dark:bg-gray-800 relative overflow-hidden">

      {/* Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <YellowGradient className="left-1/3 top-10" size="w-64 h-64" opacity="opacity-20 dark:opacity-10" />
        <CodeSymbol symbol="{" className="top-12 left-12 text-2xl font-bold" delay={0.5} duration={7} />
        <CodeSymbol symbol="}" className="bottom-12 right-12 text-2xl font-bold" delay={2} duration={7} />
        <DottedPattern className="bottom-4 left-1/4 text-brand-mustard/20" width={120} height={80} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-poppins text-black dark:text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-black/70 dark:text-gray-300 text-base sm:text-lg">
            Technologies I work with
          </p>
          {/* Small Accent Line */}
          <div className="w-16 h-1 bg-brand-mustard rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Skills Carousel */}
        <div className="relative">

          {/* Left Arrow */}
          <motion.button
            type="button"
            onClick={() => scrollSkills('left')}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Previous skills"
            className="
              absolute left-0 top-1/2 -translate-y-1/2 z-20
              hidden sm:flex
              items-center justify-center
              w-12 h-12
              rounded-full
              bg-white dark:bg-gray-700
              shadow-lg
              border border-gray-100 dark:border-gray-600
              text-black dark:text-white
              hover:bg-brand-mustard
              hover:text-black
              transition-all duration-300
            "
          >
            <HiChevronLeft size={28} />
          </motion.button>

          {/* Right Arrow */}
          <motion.button
            type="button"
            onClick={() => scrollSkills('right')}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Next skills"
            className="
              absolute right-0 top-1/2 -translate-y-1/2 z-20
              hidden sm:flex
              items-center justify-center
              w-12 h-12
              rounded-full
              bg-white dark:bg-gray-700
              shadow-lg
              border border-gray-100 dark:border-gray-600
              text-black dark:text-white
              hover:bg-brand-mustard
              hover:text-black
              transition-all duration-300
            "
          >
            <HiChevronRight size={28} />
          </motion.button>

          {/* Left Fade */}
          <div
            className="
              absolute left-0 top-0 bottom-0 w-16
              bg-gradient-to-r from-white dark:from-gray-800
              to-transparent
              z-10
              pointer-events-none
            "
          />

          {/* Right Fade */}
          <div
            className="
              absolute right-0 top-0 bottom-0 w-16
              bg-gradient-to-l from-white dark:from-gray-800
              to-transparent
              z-10
              pointer-events-none
            "
          />

          {/* Scroll Area */}
          <div
            ref={scrollRef}
            className="
              flex
              gap-4 sm:gap-5
              overflow-x-auto
              scroll-smooth
              px-10 sm:px-16
              py-6
              snap-x snap-mandatory
            "
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {skills.map((skill) => {
              const IconComponent = skill.icon;

              return (
                <motion.div
                  key={skill.id}
                  whileHover={{
                    scale: 1.05,
                    y: -6,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 20,
                  }}
                  className="flex-shrink-0 snap-center"
                >
                  <div
                    className="
                      w-[145px] h-[145px]
                      sm:w-[155px] sm:h-[155px]
                      md:w-[160px] md:h-[160px]

                      bg-brand-lightGray
                      dark:bg-gray-700

                      rounded-2xl

                      flex flex-col
                      items-center
                      justify-center
                      gap-3

                      shadow-md
                      hover:shadow-xl

                      border border-transparent
                      hover:border-brand-mustard/30

                      transition-all duration-300
                    "
                  >
                    <IconComponent
                      size={38}
                      style={{ color: skill.color }}
                      className="sm:w-10 sm:h-10"
                    />

                    <span
                      className="
                        text-xs sm:text-sm
                        font-semibold
                        text-black dark:text-white
                        text-center
                        px-2
                      "
                    >
                      {skill.name}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Functional Carousel Pagination Dots */}
        <div className="flex justify-center items-center gap-2 mt-3">
          {Array.from({ length: totalDots }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => scrollToDot(index)}
              aria-label={`Go to skills group ${index + 1}`}
              aria-current={activeDot === index ? 'true' : 'false'}
              className={`
        rounded-full
        transition-all
        duration-300
        ${activeDot === index
                  ? 'w-2.5 h-2.5 bg-brand-mustard'
                  : 'w-2 h-2 bg-gray-300 dark:bg-gray-600'
                }
      `}
            />
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex sm:hidden justify-center items-center gap-2 mt-2 text-xs text-black/50 dark:text-gray-400">
          <HiChevronLeft size={16} />
          <span>Swipe to explore</span>
          <HiChevronRight size={16} />
        </div>

        {/* Desktop Hint */}
        <p className="hidden sm:block text-center text-xs text-black/40 dark:text-gray-500 mt-3">
          The way I approach software development
        </p>

        {/* Professional Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="
    grid
    grid-cols-2
    lg:grid-cols-4
    gap-3
    sm:gap-4
    max-w-5xl
    mx-auto
    mt-8
  "
        >
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="
          bg-white
          dark:bg-gray-700
          border
          border-gray-100
          dark:border-gray-600
          rounded-xl
          px-3
          py-4
          sm:px-4
          sm:py-5
          shadow-sm
          hover:shadow-md
          transition-shadow
        "
              >
                <div className="flex items-center gap-3">
                  {/* Icon */}
                  <div
                    className="
              flex-shrink-0
              w-9
              h-9
              sm:w-10
              sm:h-10
              rounded-full
              bg-brand-mustard/10
              flex
              items-center
              justify-center
            "
                  >
                    <Icon
                      className="text-brand-mustard"
                      size={20}
                    />
                  </div>

                  {/* Text */}
                  <div className="min-w-0">
                    <h3 className="
              text-xs
              sm:text-sm
              font-semibold
              text-black
              dark:text-white
              truncate
            ">
                      {item.title}
                    </h3>

                    <p className="
              text-[10px]
              sm:text-xs
              text-black/60
              dark:text-gray-300
              mt-1
              truncate
            ">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>



      {/* Hide Scrollbar */}
      <style>{`
        #skills div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Skills;
