// Skills data for horizontal scroll section
import {
  FaReact,
  FaAngular,
  FaJs,
  FaJava,
  FaServer,
  FaNode,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaDocker,
  FaAws
} from 'react-icons/fa';
import {
  SiTypescript,
  SiSpring,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiTailwindcss
} from 'react-icons/si';
import { HiLightningBolt, HiOutlineShieldCheck, HiOutlineCode, HiOutlineSupport } from 'react-icons/hi';


export const skills = [
  { id: 1, name: 'React', icon: FaReact, color: '#61DAFB' },
  { id: 2, name: 'Angular', icon: FaAngular, color: '#DD0031' },
  { id: 3, name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
  { id: 4, name: 'Microservices', icon: FaServer, color: '#4479A1' },
  { id: 5, name: 'Java', icon: FaJava, color: '#ED8B00' },
  { id: 6, name: 'Spring Boot', icon: SiSpring, color: '#6DB33F' },
  // { id: 7, name: 'Node.js', icon: FaNode },

  { id: 9, name: 'MySQL', icon: SiMysql, color: '#4479A1' },
  { id: 10, name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
  // { id: 11, name: 'MongoDB', icon: SiMongodb },
  { id: 12, name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
  { id: 13, name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
  // { id: 14, name: 'Tailwind CSS', icon: SiTailwindcss },
  { id: 15, name: 'Git & Github', icon: FaGitAlt, color: '#F05032' },
  { id: 16, name: 'Docker', icon: FaDocker, color: '#2496ED' },
  { id: 17, name: 'AWS', icon: FaAws, color: '#FF9900' },
];

export const highlights = [
  {
    icon: HiLightningBolt,
    title: 'Continuous Learning',
    description: 'learning & improving',
  },
  {
    icon: HiOutlineSupport,
    title: 'Best Practices',
    description: 'Clean & scalable code',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Performance Focused',
    description: 'Optimized solutions',
  },
  {
    icon: HiOutlineCode,
    title: 'Problem Solver',
    description: 'Creative thinking',
  },
];