# Portfolio Website

A modern, dark-themed portfolio website for Mohammed Mazin Cheriyan - Backend Developer & ML Enthusiast.

## Features

- 🎨 Modern dark theme with pure black background (#000000)
- ✨ Smooth animations and transitions using Framer Motion
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎯 Smooth scroll navigation with active section highlighting
- 💫 Interactive hover effects and micro-animations
- 🌐 SEO optimized with proper meta tags
- ♿ Accessible design with keyboard navigation support

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **CSS3** - Styling with custom properties

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
portfolio-website/
├── public/
│   ├── favicon.ico
│   └── resume.pdf (add your resume here)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   └── global.css
│   ├── utils/
│   │   └── scrollUtils.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Customization

### Update Contact Information

1. Edit `src/components/Contact.jsx` and update the email address
2. Update LinkedIn URL in `src/components/Hero.jsx` and `src/components/Contact.jsx`
3. Update GitHub URL if different from `https://github.com/mzziin`

### Add Resume

1. Place your resume PDF in the `public/` folder
2. Name it `resume.pdf` (or update the link in `src/components/Hero.jsx`)

### Update Certificate Links

Edit `src/components/Achievements.jsx` and update the certificate links.

### Customize Colors

Edit CSS custom properties in `src/styles/global.css`:

```css
:root {
  --accent-primary: #00ff88;
  --accent-secondary: #8b5cf6;
  /* ... */
}
```

## Deployment

### Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy!

### Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

### GitHub Pages

1. Install `gh-pages`: `npm install --save-dev gh-pages`
2. Add to `package.json`:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```
3. Run: `npm run deploy`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

Mohammed Mazin Cheriyan
- GitHub: [@mzziin](https://github.com/mzziin)
- Email: [Your Email]

---

Built with ❤️ using React and Vite
