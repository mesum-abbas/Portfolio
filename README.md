# Muhammad Mesum Abbas - Portfolio

A modern, responsive portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion. Showcasing skills, projects, and experience with beautiful animations and interactive elements.

## 🚀 Features

- **Modern Design**: Clean, professional layout with gradient accents
- **Dark/Light Mode**: Toggle between themes with localStorage persistence
- **Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Framer Motion powered animations and transitions
- **Interactive Elements**: Hover effects, scroll animations, and micro-interactions
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Performance**: Optimized for fast loading and smooth performance
- **Accessibility**: WCAG compliant with keyboard navigation support

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Vercel/Netlify ready

## 📋 Sections

1. **Hero**: Animated introduction with typewriter effect
2. **About**: Personal information, education, and certifications
3. **Skills**: Interactive skill cards with progress bars
4. **Projects**: Project showcase with detailed modals
5. **Experience**: Timeline of work experience and achievements
6. **Contact**: Contact form and social media links

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Layout.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Projects.tsx
│       ├── Experience.tsx
│       └── Contact.tsx
├── hooks/
│   ├── useTheme.tsx
│   └── useScrollAnimation.tsx
├── data/
│   └── portfolio.ts
├── styles/
│   └── globals.css
├── App.tsx
└── main.tsx
```

## 🎨 Customization

### Personal Information

Edit `src/data/portfolio.ts` to update your personal information:

- Personal details (name, bio, location)
- Contact information
- Skills and proficiency levels
- Projects and descriptions
- Work experience
- Education and certifications

### Styling

- **Colors**: Modify the color palette in `tailwind.config.js`
- **Fonts**: Update Google Fonts in `index.html`
- **Animations**: Adjust animation settings in components

### Adding New Sections

1. Create a new component in `src/components/sections/`
2. Add it to the main `App.tsx`
3. Update navigation in `Header.tsx`

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings if needed

### Other Platforms

The project is compatible with any static hosting service that supports React applications.

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast ratios
- Screen reader friendly

## 🔧 Performance Optimization

- Lazy loading for images
- Code splitting
- Optimized bundle size
- Efficient animations
- Minimal dependencies

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

- **Email**: messum321@gmail.com
- **LinkedIn**: [Mesum Abbas](https://www.linkedin.com/in/mesum-abbas-b2a2a9305/)
- **GitHub**: [mesum-abbas](https://github.com/mesum-abbas)

---

Built with ❤️ by Muhammad Mesum Abbas
