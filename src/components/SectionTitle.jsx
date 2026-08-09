import { motion } from 'framer-motion';

const SectionTitle = ({
  subtitle,
  title,
  description,
  className = ''
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`text-center mb-4 ${className}`}
    >

      {/* Subtitle with Mustard Dots */}
      {subtitle && (
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-mustard"></span>

          <span className="text-brand-leafGreen dark:text-brand-mustard font-semibold text-xs sm:text-sm uppercase tracking-widest">
            {subtitle}
          </span>

          <span className="w-1.5 h-1.5 rounded-full bg-brand-mustard"></span>
        </div>
      )}

      {/* Main Title */}
      {title && (
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-poppins text-black dark:text-white">
          {title}
        </h2>
      )}

      {/* Mustard Underline */}
      {title && (
        <div className="flex justify-center mt-2">
          <div className="w-16 h-1 bg-brand-mustard rounded-full"></div>
        </div>
      )}

      {/* Description */}
      {description && (
        <p className="text-black/70 dark:text-gray-300 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
          {description}
        </p>
      )}

    </motion.div>
  );
};

export default SectionTitle;