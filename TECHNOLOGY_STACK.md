# Project Technology Stack

This document details the core technologies, libraries, and frameworks utilized to build this portfolio website. We outline each dependency, its purpose, and how it is integrated into the codebase.

---

## 🛠️ Main Stack

| Technology | Version | Purpose in Project |
| :--- | :--- | :--- |
| **React** | `^18.2.0` | Powers the component-based UI architecture, component lifecycle management, and reactive application state (e.g., dark mode toggle). |
| **Vite** | `^5.0.8` | Serves as the ultra-fast development server, bundler, and build optimizer for the production static pages. |
| **JavaScript (ES6+) & JSX** | - | The programming language and syntax used for writing React components, hooks, module imports/exports, and asynchronous API calls. |

---

## 🎨 Styling & Animation

| Tool / Library | Version | Purpose in Project |
| :--- | :--- | :--- |
| **Tailwind CSS** | `^3.3.6` | Standard utility-first class framework used across components to define layouts, responsive screen handling, colors, spacing, and typographic properties. |
| **Framer Motion** | `^10.16.16` | Used for fluid animations, fade-ins, card entries, stagger transitions, hover states, and dynamic elements visibility upon scrolling. |
| **PostCSS & Autoprefixer** | `^8.4.32` / `^10.4.16` | Behind-the-scenes CSS post-processing pipeline that compiles Tailwind and adds vendor prefixes to maintain browser compatibility. |
| **Vanilla CSS** | - | Custom variables, keyframe animations, and base style configurations defined in `src/index.css`. |

---

## 🔌 Integrations & Services

| Library | Version | Purpose in Project |
| :--- | :--- | :--- |
| **EmailJS Browser SDK** | `^3.11.0` | Enables client-side email delivery from the **Contact** section form directly via EmailJS cloud services, bypassing the need for a custom API or backend server. |
| **React Icons** | `^4.12.0` | Supplies customizable icons from popular libraries (specifically FontAwesome `react-icons/fa`) for social links and action buttons. |

---

## 📂 Project Architecture Overview

The codebase is organized into a modular single-page React application structure:
```
e:\Website
├── dist/                   # Production-optimized builds
├── public/                 # Static public assets (images, PDFs)
├── src/
│   ├── components/         # Reusable styling & UI components (Navbar, Footer, Card, Button)
│   ├── config/             # Environment & service configurations (EmailJS, social links)
│   ├── data/               # Constants and data files (projects, education, experience)
│   ├── sections/           # Major page sections (Hero, About, Skills, Projects, Experience, Education, Contact)
│   ├── App.jsx             # Main application orchestrator & theme manager (Dark/Light mode)
│   ├── main.jsx            # React root mount point
│   └── index.css           # Global stylesheet containing custom variables
├── package.json            # Dependencies, devDependencies, and build scripts
└── vite.config.js          # Vite build config
```

> [!NOTE]
> **Optional Dependency note**: `next` (Next.js v16) is listed under the dependencies in `package.json` but is currently unused, with Vite serving as the single-page application orchestrator.
