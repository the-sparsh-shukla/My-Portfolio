# My-Portfolio

> A modern, tech-themed personal portfolio website showcasing skills, experience, and projects with interactive animations and theme customization.

![React](https://img.shields.io/badge/React-19.0-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.2-purple?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.1-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Overview

This is a fully responsive, animated portfolio website built with modern web technologies. It features:

- ✨ **Interactive UI** - Smooth animations and transitions powered by Motion library
- 🎨 **Theme Switcher** - Multiple color themes (Matrix, Cyber, Amber, Rose) with persistent storage
- 📱 **Fully Responsive** - Mobile-first design using Tailwind CSS
- ⚡ **Performance Optimized** - Built with Vite for fast development and production builds
- 🔗 **API Integration** - Google Genai integration for intelligent features
- 🎭 **Terminal Experience** - Interactive command panel with retro aesthetic
- 📴 **Boot Sequence** - Matrix-style startup animation

## 📋 Features

### Personal Profile
- Professional summary and introduction
- Profile image with fallback support
- Direct contact information
- Social media links (GitHub, LinkedIn, Twitter, Instagram, LeetCode)

### Professional Showcase
- **Skills**: Comprehensive skill set including Full Stack Development, AI/ML, Problem Solving, and Open Source Contribution
- **Experience**: Community roles and contributions (SphereXCommunity, Open Source Connect, CodeRush X, Elite Coders)
- **Education**: Computer Science Engineering student at GLAU (Batch 2025-2029)
- **Certifications**: Achievements and recognitions

### Interactive Elements
- Theme customization with 4 distinct color schemes
- Smooth page transitions and animations
- Terminal-style command interface
- Responsive navigation
- Real-time theme persistence using localStorage

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI library and component framework |
| **TypeScript** | Static typing and type safety |
| **Vite 6.2** | Fast build tool and dev server |
| **Tailwind CSS 4.1** | Utility-first CSS framework |
| **Motion (Framer Motion)** | Advanced animations and transitions |
| **Lucide React** | Beautiful icon library |
| **@google/genai** | AI integration |
| **Express.js** | Backend server (optional) |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+ or yarn
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/My-Portfolio.git
cd My-Portfolio
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server with hot module replacement:

```bash
npm run dev
```

The app will be available at `http://localhost:3000` (or the specified port).

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3000 with host 0.0.0.0 |
| `npm run build` | Create optimized production build |
| `npm run preview` | Preview production build locally |
| `npm run clean` | Remove dist directory |
| `npm run lint` | Type-check with TypeScript |

## 🎨 Theme Customization

The portfolio includes 4 built-in themes accessible via the theme switcher:

- **Matrix** - Classic green theme (#00ff41)
- **Cyber** - Cyan blue theme (#00d4ff)
- **Amber** - Gold theme (#ffb000)
- **Rose** - Pink theme (#ff007f)

Theme preference is automatically saved to localStorage and persists across sessions.

## 📁 Project Structure

```
My-Portfolio/
├── src/
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # React entry point
│   ├── index.css            # Global styles
│   ├── constants.ts         # Portfolio data and configuration
│   ├── types.ts             # TypeScript type definitions
│   └── ...
├── public/                  # Static assets
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## 🔧 Environment Variables

Create a `.env` file in the root directory (optional):

```
VITE_GEMINI_API_KEY=your_api_key_here
```

If using Google Genai features, ensure the API key is properly configured.

## 📦 Dependencies

### Core Dependencies
- **react** (19.0.0) - React UI library
- **react-dom** (19.0.0) - React DOM rendering
- **typescript** (~5.8.2) - TypeScript language
- **vite** (^6.2.0) - Build tool

### UI & Styling
- **@tailwindcss/vite** (^4.1.14) - Tailwind CSS Vite plugin
- **tailwindcss** (^4.1.14) - Utility-first CSS framework
- **lucide-react** (^0.546.0) - Icon library

### Animation & Effects
- **motion** (^12.38.0) - Animation library (formerly Framer Motion)

### AI Integration
- **@google/genai** (^1.29.0) - Google Generative AI SDK

### Backend
- **express** (^4.21.2) - Web server framework
- **@types/express** (^4.17.21) - TypeScript definitions for Express

### Development Tools
- **tsx** (^4.21.0) - TypeScript executor
- **autoprefixer** (^10.4.21) - CSS autoprefixer
- **@vitejs/plugin-react** (^5.0.4) - React plugin for Vite

## 🚀 Deployment

### Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Select the root directory and keep default build settings
4. Deploy!

### Deploy to Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

### Other Platforms
- **GitHub Pages** - Configure `vite.config.ts` with base path
- **Firebase Hosting** - Build and deploy with Firebase CLI
- **AWS Amplify** - Connect GitHub repo for CI/CD deployment

## 🎯 Customization Guide

### Update Portfolio Data

Edit [src/constants.ts](src/constants.ts) to customize:
- Personal information (name, email, location)
- Professional summary
- Skills and expertise
- Experience history
- Social media links
- Education details

### Modify Themes

Edit the `THEMES` array in [src/App.tsx](src/App.tsx) to add or modify color themes:

```typescript
const THEMES = [
  { id: 'custom', color: '#YOUR_COLOR', label: 'Custom' },
  // ... other themes
];
```

### Update Styling

Tailwind CSS is configured in the project. Modify:
- **Global styles**: [src/index.css](src/index.css)
- **Tailwind config**: `tailwind.config.js`
- **Component styles**: Use Tailwind utility classes in TSX files

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋 Support

If you have questions or need help:

- Open an issue on GitHub
- Check the documentation in the comments
- Review the TypeScript type definitions for API details

## 🔗 Live Demo & Links

- **GitHub**: [the-sparsh-shukla](https://github.com/the-sparsh-shukla)
- **LinkedIn**: [sparsh-shukla](https://www.linkedin.com/in/sparsh-shukla)
- **Twitter/X**: [@sparsh_shukla_](https://twitter.com/sparsh_shukla_)
- **LeetCode**: [sparsh-shukla](https://leetcode.com/sparsh-shukla)

## 📊 Performance

This portfolio is optimized for performance:

- **Code Splitting** - Vite automatically chunks code for optimal loading
- **Image Optimization** - Supports multiple image formats with fallbacks
- **CSS Minification** - Tailwind CSS with production optimization
- **Tree Shaking** - Unused code is automatically removed in builds

## 🎓 Learning Resources

This project demonstrates best practices in:

- React 19 with modern hooks patterns
- TypeScript for type-safe development
- Tailwind CSS for utility-first styling
- Vite for fast, modern development
- Component-based architecture
- Animation and motion libraries

---

**Created with ❤️ by Sparsh Shukla**

- http://localhost:3000

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Type Check

```bash
npm run lint
```

## Project Structure

```text
.
|- index.html
|- metadata.json
|- package.json
|- src/
|  |- App.tsx          # Main UI and section rendering
|  |- constants.ts     # Portfolio content data
|  |- index.css        # Theme tokens and global styles
|  |- main.tsx         # React app entry point
|  |- types.ts         # Shared TypeScript interfaces
|- tsconfig.json
|- vite.config.ts
```

## Customization

### Update Portfolio Content

Edit `src/constants.ts` to update:

- Name, title, summary
- Skills list
- Experience entries
- Education and certifications
- Contact and social links

### Update Branding Metadata

Edit `metadata.json` for project name/description metadata.

### Update Page Title and Favicon

Edit `index.html` to change the browser tab title and favicon.

## Environment Variables

The Vite configuration reads `GEMINI_API_KEY` from environment variables.

If needed, create a local env file (for example `.env.local`) and add:

```env
GEMINI_API_KEY=your_key_here
```

## Notes

- The current portfolio is configured with real profile data in `src/constants.ts`.
- Theme selection is stored in browser local storage.

## License

This project is for personal portfolio use.
