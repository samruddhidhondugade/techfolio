import { motion } from 'framer-motion';

export const DottedPattern = ({ className = '', width = 120, height = 120, dotColor = 'currentColor' }) => {
    return (
        <svg
            className={`absolute text-brand-mustard/20 dark:text-brand-mustard/15 pointer-events-none ${className}`}
            width={width}
            height={height}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <pattern id="dotPattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                    <circle cx="3" cy="3" r="1.5" fill="currentColor" />
                </pattern>
            </defs>
            <rect width={width} height={height} fill="url(#dotPattern)" />
        </svg>
    );
};

export const CircleShape = ({ className = '', size = 'w-16 h-16', delay = 0, duration = 8 }) => {
    return (
        <motion.div
            animate={{
                y: [0, -10, 0],
                x: [0, 8, 0],
            }}
            transition={{
                duration,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
                delay,
            }}
            className={`absolute rounded-full border-2 border-brand-mustard/15 dark:border-brand-mustard/10 pointer-events-none ${size} ${className}`}
        />
    );
};

export const YellowGradient = ({ className = '', size = 'w-72 h-72', opacity = 'opacity-30 dark:opacity-15' }) => {
    return (
        <div
            className={`absolute bg-brand-mustard rounded-full filter blur-3xl pointer-events-none ${size} ${opacity} ${className}`}
        />
    );
};

export const CodeSymbol = ({ symbol = '</>', className = '', delay = 0, duration = 6, size = 'text-lg' }) => {
    return (
        <motion.div
            animate={{
                y: [0, -12, 0],
                rotate: [0, 6, -6, 0],
            }}
            transition={{
                duration,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
                delay,
            }}
            className={`absolute text-brand-leafGreen/20 dark:text-brand-mustard/15 font-mono font-bold select-none pointer-events-none ${size} ${className}`}
        >
            {symbol}
        </motion.div>
    );
};
