import { motion } from 'framer-motion';
import {
  FaGithub, FaLinkedin, FaEnvelope, FaArrowRight,
  FaExternalLinkAlt
} from 'react-icons/fa';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import { portfolioConfig } from '../config/portfolio';
import { YellowGradient, DottedPattern } from '../components/BackgroundShapes';

const Contact = () => {
  const socialLinks = [
    {
      icon: FaEnvelope,
      href: `mailto:${portfolioConfig.personal.email}`,
      label: 'Email',
      title: 'Email Me',
      value: portfolioConfig.personal.email,
    },
    {
      icon: FaLinkedin,
      href: portfolioConfig.social.linkedin,
      label: 'LinkedIn',
      title: 'LinkedIn',
      value: 'linkedin.com/in/samruddhidhondugade',
    },
    {
      icon: FaGithub,
      href: portfolioConfig.social.github,
      label: 'GitHub',
      title: 'GitHub',
      value: 'github.com/samruddhidhondugade',
    },
  ];

  return (
    <section id="contact" className="py-10 sm:py-20 bg-white dark:bg-gray-800 relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <YellowGradient
          className="left-10 bottom-10"
          size="w-64 h-64"
          opacity="opacity-25 dark:opacity-15"
        />

        <DottedPattern
          className="top-1/3 left-6 text-brand-mustard/20"
          width={100}
          height={100}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading */}
        <SectionTitle
          subtitle="Get In Touch"
          title="Contact Me"
        />

        {/* Main Contact Card */}
        <motion.div
        // variants={containerVariants}
        // initial="hidden"
        // whileInView="visible"
        // viewport={{ once: true, margin: '-100px' }}
        >
          <Card className="p-0 overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">

            <div className="grid md:grid-cols-2">

              {/* ================================= */}
              {/* LEFT SIDE */}
              {/* ================================= */}

              <motion.div
                // variants={itemVariants}
                className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center"
              >
                {/* Heading */}
                <h3 className="text-2xl sm:text-3xl font-bold font-poppins text-black dark:text-white mb-6">
                  Let's Work Together
                </h3>

                {/* Main Message */}
                <p className="text-lg sm:text-xl font-semibold text-brand-deepGreen dark:text-brand-mustard leading-relaxed mb-5">
                  I'm open to software engineering opportunities,
                  interesting projects, and collaborations.
                </p>

                {/* Description */}
                <p className="text-black/70 dark:text-gray-300 leading-relaxed mb-8 max-w-xl">
                  Have a project in mind, a question to ask, or just want
                  to say hello? I'd love to hear from you!
                </p>

                {/* CTA */}
                <div className="mb-8">
                  <Button
                    href={`mailto:${portfolioConfig.personal.email}`}
                    variant="primary"
                    icon={FaArrowRight}
                    iconPosition="right"
                    className="text-base px-5 py-2.5"
                  >
                    Let's Talk
                  </Button>
                </div>

                {/* Availability Badge */}
                <div className="inline-flex items-center self-start gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 rounded-full">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>

                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>

                  <span className="text-sm font-medium text-green-700 dark:text-green-400">
                    Let's build something meaningful together :)
                  </span>
                </div>
              </motion.div>
              {/* ================================= */}
              {/* RIGHT SIDE */}
              {/* ================================= */}

              <motion.div
                // variants={itemVariants}
                className="p-8 sm:p-10 lg:p-12 bg-gray-50/70 dark:bg-gray-900/40 border-t md:border-t-0 md:border-l border-gray-100 dark:border-gray-700"
              >
                <div className="h-full flex flex-col justify-center">

                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target={
                          social.label === 'Email'
                            ? undefined
                            : '_blank'
                        }
                        rel={
                          social.label === 'Email'
                            ? undefined
                            : 'noopener noreferrer'
                        }
                        // whileHover={{ x: 6 }}
                        // transition={{ duration: 0.2 }}
                        className={`
                          group flex items-center gap-5 py-5
                          ${index !== socialLinks.length - 1
                            ? 'border-b border-gray-200 dark:border-gray-700'
                            : ''
                          }
                        `}
                      >

                        {/* Icon */}
                        <div className="flex-shrink-0 w-14 h-14 bg-white dark:bg-gray-800 rounded-full shadow-sm flex items-center justify-center text-brand-deepGreen dark:text-brand-mustard group-hover:bg-brand-mustard group-hover:text-black">
                          <Icon size={24} />
                        </div>

                        {/* Text */}
                        <div className="flex-1 min-w-0">
                          <p className="text-lg font-bold text-black dark:text-white mb-1">
                            {social.title}
                          </p>

                          <p className="text-sm sm:text-base text-black/60 dark:text-gray-400 truncate">
                            {social.value}
                          </p>
                        </div>

                        {/* Arrow */}
                        <FaExternalLinkAlt
                          size={16}
                          className="flex-shrink-0 text-brand-deepGreen dark:text-brand-mustard group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                        />
                      </a>
                    );
                  })}

                </div>
              </motion.div>

            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
