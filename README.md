# Trillo - Animated Portfolio Website

A modern, fully responsive personal portfolio website built with **React JS**, **Framer Motion**, and **Tailwind CSS**. Features smooth animations, interactive elements, and a beautiful gradient background design.

## Features

- **Smooth Animations** - Page transitions, scroll reveals, and micro-interactions using Framer Motion
- **Responsive Design** - Mobile-first approach with full responsiveness across all devices
- **Interactive Components** - Hover effects, animated buttons, and engaging UI elements
- **Animated Backgrounds** - Floating shapes, gradient animations, and particle effects
- **Modern Stack** - Built with React 18, Vite, and Tailwind CSS
- **SEO Friendly** - Optimized structure and semantic HTML
- **Performance Optimized** - Fast load times with smooth 60fps animations

## Tech Stack

- **Frontend Framework**: React 18+
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + PostCSS
- **Animations**: Framer Motion, GSAP
- **Routing**: React Router v6
- **Package Manager**: npm/yarn

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Navigation with mobile menu
│   ├── ParticlesBackground.jsx # Floating particle animation
│   ├── FloatingShapes.jsx       # Animated gradient shapes
│   ├── ProjectCard.jsx          # Project card component
│   └── ContactForm.jsx          # Contact form with validation
├── pages/
│   ├── Hero.jsx                 # Hero section with intro
│   ├── About.jsx                # About me section
│   ├── Skills.jsx               # Skills & expertise section
│   ├── Projects.jsx             # Projects showcase
│   ├── Experience.jsx           # Experience & education timeline
│   └── Contact.jsx              # Contact section
├── App.jsx                      # Main app component
├── main.jsx                     # Entry point
└── index.css                    # Global styles
```

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/trillo-portfolio.git
   cd trillo-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:3000`

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Customization

### Update Personal Information
Edit the content in each page component:
- **Hero.jsx** - Your name, title, and intro text
- **About.jsx** - Bio and personal details
- **Skills.jsx** - Add/remove skills and categories
- **Projects.jsx** - Add your own projects
- **Experience.jsx** - Update work experience and education
- **Contact.jsx** - Add your contact information and social links

### Customize Colors
Modify the color scheme in `tailwind.config.js`:
```js
extend: {
  colors: {
    // Add custom colors here
  }
}
```

### Update Animations
Framer Motion animations can be customized in each component. Examples:
- `transition` - Duration and easing
- `whileHover` - Hover animations
- `whileInView` - Scroll animations
- `variants` - Predefined animation patterns

## Animation Highlights

- **Page Transitions** - Smooth fade and slide animations between routes
- **Scroll Reveals** - Elements animate in when they come into view
- **Parallax Effects** - Floating shapes move at different speeds
- **Hover Interactions** - Interactive hover effects on all clickable elements
- **Gradient Animations** - Animated gradients throughout the site
- **Floating Elements** - Subtle floating motion on background shapes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized animations with hardware acceleration
- Smooth 60fps performance
- Lazy loading of components
- Minimal bundle size with Vite

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Then connect your repository to Netlify
```

### Deploy to GitHub Pages
Add to `vite.config.js`:
```js
export default {
  base: '/trillo-portfolio/',
  // ... other config
}
```

Then:
```bash
npm run build
git add dist/ -f
git commit -m "Deploy"
git push
```

## Future Enhancements

- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] Blog section
- [ ] Project filter/search
- [ ] Newsletter signup
- [ ] Analytics integration

## License

MIT License - feel free to use this template for your personal portfolio

## Support

For issues or questions, please open an issue on the repository or reach out via email.

---

**Built with** ❤️ **by Jason Anthony Trillo**

Visit the live demo: [jasonanthonytrillo.com](https://jasonanthonytrillo.com)
