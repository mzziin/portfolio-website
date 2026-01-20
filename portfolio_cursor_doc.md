# Portfolio Website Development Document
## Mohammed Mazin Cheriyan

---

## Project Overview

Build a single-page portfolio website with a modern, aesthetic dark theme using pure black (#000000) as the primary background. The design should follow a tech-oriented theme with smooth animations, hover effects, and transitions that create an engaging user experience.

**Tech Stack:**
- React with Vite
- JavaScript
- CSS3 (or Tailwind CSS for utility-first approach)
- Framer Motion or similar for animations (optional)

**Design Inspiration:**
- Reference: https://www.dark.design
- Focus on minimalist, high-contrast design
- Use subtle gradients, glows, and neon accents
- Implement glassmorphism effects where appropriate

---

## Color Palette

### Primary Colors
- **Background**: #000000 (Pure Black)
- **Surface/Cards**: #0a0a0a to #111111 (Very dark gray)
- **Primary Accent**: #00ff88 or #00d9ff (Neon green or cyan)
- **Secondary Accent**: #8b5cf6 or #ec4899 (Purple or pink)

### Text Colors
- **Primary Text**: #ffffff (White)
- **Secondary Text**: #a0a0a0 (Light gray)
- **Muted Text**: #666666 (Medium gray)

### Interactive Elements
- **Hover States**: Add glow effects with primary accent color
- **Links**: Primary accent color with underline animation
- **Buttons**: Gradient or solid accent with hover lift effect

---

## Layout Structure

### Navigation Bar (Fixed/Sticky)
- Logo/Name on the left: "MZN" or "Mohammed Mazin"
- Navigation links on the right: About | Skills | Projects | Education | Contact
- Smooth scroll to sections on click
- Add subtle backdrop blur effect when scrolled
- Highlight active section in navigation

### Hero Section
**Content:**
- Large heading with name: "Mohammed Mazin Cheriyan"
- Animated typing effect for roles: "Backend Developer | ML Enthusiast | Software Engineer"
- Brief tagline: "Masters Student in Computer Application | Building Scalable Solutions"
- CTA Buttons:
  - "View Projects" (scroll to projects)
  - "Download Resume" (download CV)
  - "Get in Touch" (scroll to contact)
- Social links (GitHub, LinkedIn, Email) with hover animations

**Design Elements:**
- Implement particle effects or grid background
- Add animated gradient text for name
- Floating/parallax effect on scroll
- Geometric shapes or code snippets in background (subtle)

---

## About Section

**Heading:** "About Me"

**Content:**
```
[PLACEHOLDER - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Currently pursuing my Masters in Computer Application at TKM College of Engineering, with a passion for backend development and exploring the world of Machine Learning. I enjoy building scalable systems and solving complex problems through code.]
```

**Layout:**
- Two-column layout (text on left, image/visual on right)
- Or single column with centered text and profile image above
- Add subtle animations when section comes into view

**Additional Info:**
- Current Status: "🎓 Masters Student (MCA) - 1st Year"
- Focus Areas: "Backend Development, System Design, ML (Learning)"
- Availability: "Open to Internships | Available for Freelance"

---

## Skills Section

**Heading:** "Technical Skills"

**Categories:**

### Programming Languages
- Python
- C
- Java
- C#
- SQL
- JavaScript
- HTML/CSS

### Frameworks & Technologies
- .NET (ASP.NET Core)
- FastAPI
- Express.js
- React
- Socket.io

### Databases
- SQLite
- SQL Server
- PostgreSQL

### Tools & DevOps
- Docker
- Docker Compose
- Git & GitHub

**Design:**
- Display as animated skill cards or tags
- Each skill should have hover effect (glow, scale, or tilt)
- Consider grouping by category with visual separators
- Add progress bars or proficiency indicators (optional)
- Use icons where possible (Devicon or similar)

---

## Projects Section

**Heading:** "Featured Projects"

**Layout:** Card-based grid (2 columns on desktop, 1 on mobile)

### Project 1: MCA-gle Backend
**Title:** MCA-gle - Universal Peer-to-Peer Chat Application

**Description:**
A real-time peer-to-peer chat application enabling seamless communication between users. Built with a focus on scalability and clean architecture.

**Key Features:**
- Real-time messaging with Socket.io
- Layered architecture for maintainability
- Express.js backend with React frontend
- Collaborative project (Backend development)

**Tech Stack:**
- Express.js
- Socket.io
- React
- Node.js

**Links:**
- GitHub: https://github.com/mzziin/MCA-gle-backend
- Live Demo: [If available]

---

### Project 2: WorkNet API
**Title:** WorkNet - Job Portal API

**Description:**
A robust REST API for a job portal platform featuring secure authentication, efficient data management, and scalable architecture.

**Key Features:**
- Layered architecture with Repository Pattern
- JWT-based authentication
- Password hashing with bcrypt
- Asynchronous programming for performance
- Dependency Injection (DI)
- Fully containerized with Docker

**Tech Stack:**
- .NET 8
- SQL Server
- Docker & Docker Compose
- JWT Authentication

**Links:**
- GitHub: https://github.com/mzziin/WorkNet-API
- Live Demo: [If available]

---

### Project 3: StockManager API
**Title:** StockManager - Warehouse Management API

**Description:**
A warehouse management system API built with modern .NET practices, focusing on inventory tracking and management.

**Key Features:**
- Layered architecture
- RESTful API design
- Efficient inventory management
- Clean code principles

**Tech Stack:**
- .NET 8
- SQL Server
- Entity Framework Core

**Links:**
- GitHub: https://github.com/mzziin/StockManager-API
- Live Demo: [If available]

---

**Project Card Design:**
- Dark card with subtle border/glow
- Project thumbnail or icon at top
- Title, description, tech stack tags
- Hover effect: lift, glow, or tilt
- Links to GitHub and live demo (if available)
- "View Project" button with arrow animation

---

## Education & Experience Section

**Heading:** "Education & Experience"

**Layout:** Timeline or card-based

### Education

**Master of Computer Applications (MCA)**
- Institution: TKM College of Engineering
- Duration: [Start Year] - [Expected End Year]
- Status: Currently in 1st Year
- Focus: Software Engineering, Backend Development

**Bachelor of Science in Computer Science (BSc CS)**
- Institution: Calicut University
- Duration: [Start Year] - [End Year]
- Status: Completed

### Leadership & Activities

**Tech Lead - TinkerHub**
- Campus tech community leadership role
- Organizing technical events and workshops
- Mentoring students in technology

### Training & Bootcamps

**ASP.NET Full Stack Training Program**
- Duration: 6 months (Post-graduation)
- Focus: Full-stack development with ASP.NET ecosystem
- Skills: Backend APIs, Frontend integration, Database design

---

## Achievements & Certifications

**Heading:** "Achievements & Certifications"

### Achievements

**🏆 Meta AR Hackathon Winner**
- Prize: $600
- Competition: Global hackathon conducted by Meta
- Project: AR Filter development using Spark AR for Instagram
- Recognition: International competition

### Certifications

**CS50x - Introduction to Computer Science**
- Institution: Harvard University (edX)
- Certificate Link: [PLACEHOLDER - Add link later]

**CS50P - Introduction to Programming with Python**
- Institution: Harvard University (edX)
- Certificate Link: [PLACEHOLDER - Add link later]

**Design:**
- Achievement cards with icons/badges
- Certification cards with institution logos
- Hover effects with subtle animations
- Click to view certificate (modal or new tab)

---

## Contact Section

**Heading:** "Get In Touch"

**Subheading:** "Open to internships and freelance opportunities. Let's build something amazing together!"

**Contact Methods:**

### Email
- Label: "Email"
- Value: [Your Email - Placeholder]
- Action: Click to copy or mailto link

### LinkedIn
- Label: "LinkedIn"
- Value: "Connect with me"
- Link: [PLACEHOLDER - Add LinkedIn URL]
- Icon: LinkedIn logo

### GitHub
- Label: "GitHub"
- Value: "Check out my code"
- Link: [PLACEHOLDER - Add GitHub URL]
- Icon: GitHub logo

**Contact Form (Optional):**
If you want to add a contact form:
- Fields: Name, Email, Message
- Submit button with loading state
- Success/error notifications
- Form validation
- Can integrate with EmailJS or similar service

**Design:**
- Large contact cards with icons
- Hover effects (glow, scale)
- Copy-to-clipboard functionality for email
- Social icons with brand colors on hover

---

## Footer

**Content:**
- Copyright: "© 2025 Mohammed Mazin Cheriyan. All rights reserved."
- Quick links: About | Skills | Projects | Contact
- Social media icons
- "Back to top" button

**Design:**
- Minimal, clean design
- Subtle border/divider at top
- Center-aligned or split layout

---

## Technical Implementation Details

### Animations & Interactions

**Scroll Animations:**
- Fade in sections as they enter viewport
- Stagger animations for cards and skill items
- Parallax effects for hero section
- Use Intersection Observer API or Framer Motion

**Hover Effects:**
- Cards: lift (translateY) + shadow/glow
- Buttons: scale + gradient shift
- Links: underline animation (width: 0 to 100%)
- Skills: rotate slightly + glow
- Project cards: border glow + image zoom

**Navigation:**
- Smooth scroll behavior
- Active section highlighting
- Scroll progress indicator (optional)
- Mobile hamburger menu with animation

**Cursor Effects (Optional):**
- Custom cursor with accent color
- Cursor glow effect
- Interactive cursor that responds to hoverable elements

### Responsive Design

**Breakpoints:**
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

**Mobile Considerations:**
- Hamburger navigation menu
- Single column layouts
- Touch-friendly button sizes (min 44px)
- Optimized animations for performance
- Reduced motion for accessibility

### Performance Optimization

- Lazy load images
- Code splitting for components
- Optimize assets (compress images, minify CSS/JS)
- Use WebP format for images
- Implement loading states
- Add preload for critical fonts

### Accessibility

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators for interactive elements
- Alt text for images
- Sufficient color contrast (check WCAG AA)
- Reduced motion media query support

---

## Assets Needed

### Images
- Profile photo (professional headshot)
- Project thumbnails/screenshots
- Background patterns (optional)
- Logo/favicon

### Icons
- Social media icons (GitHub, LinkedIn, Email)
- Skill icons (tech stack logos)
- Achievement badges
- Navigation icons

### Fonts
- Primary: Inter, Poppins, or Space Grotesk (modern sans-serif)
- Monospace: Fira Code or JetBrains Mono (for code snippets)
- Load from Google Fonts or host locally

---

## File Structure

```
portfolio-website/
├── public/
│   ├── favicon.ico
│   ├── resume.pdf
│   └── assets/
│       ├── images/
│       └── icons/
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
│   │   ├── global.css
│   │   └── animations.css
│   ├── utils/
│   │   └── scrollUtils.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Development Checklist

### Phase 1: Setup
- [ ] Initialize Vite + React project
- [ ] Install dependencies (React Router if needed, animation libraries)
- [ ] Set up folder structure
- [ ] Configure ESLint and Prettier

### Phase 2: Basic Layout
- [ ] Create navigation component
- [ ] Implement hero section
- [ ] Build section components (About, Skills, Projects, etc.)
- [ ] Add footer component

### Phase 3: Styling
- [ ] Implement dark theme with pure black background
- [ ] Style all sections with modern aesthetic
- [ ] Add responsive breakpoints
- [ ] Implement glassmorphism and glow effects

### Phase 4: Interactivity
- [ ] Add smooth scroll navigation
- [ ] Implement hover effects on cards and buttons
- [ ] Add scroll animations with Intersection Observer
- [ ] Create mobile hamburger menu

### Phase 5: Content
- [ ] Add all project details and descriptions
- [ ] Include education and experience information
- [ ] Add achievements and certifications
- [ ] Set up contact links and resume download

### Phase 6: Polish
- [ ] Optimize images and assets
- [ ] Test on different devices and browsers
- [ ] Add loading states
- [ ] Implement accessibility features
- [ ] Add meta tags for SEO

### Phase 7: Deployment
- [ ] Build production version
- [ ] Deploy to Vercel/Netlify/GitHub Pages
- [ ] Test live site
- [ ] Add actual links for LinkedIn, GitHub, email
- [ ] Update certificate links

---

## Animation Libraries (Recommendations)

**Framer Motion** (Recommended)
```bash
npm install framer-motion
```
- Easy to use with React
- Powerful animation API
- Great for scroll animations and page transitions

**AOS (Animate On Scroll)**
```bash
npm install aos
```
- Simple scroll animations
- CSS-based
- Lightweight

**GSAP**
```bash
npm install gsap
```
- Most powerful animation library
- Excellent performance
- Great for complex animations

---

## Additional Features (Optional Enhancements)

1. **Blog Section**: If you want to share technical articles
2. **Theme Toggle**: Add light/dark mode switcher
3. **Language Toggle**: English/Other language support
4. **Testimonials**: If you have recommendations
5. **Analytics**: Add Google Analytics or similar
6. **3D Elements**: Three.js for interactive 3D graphics
7. **Particle Effects**: particles.js for background effects
8. **Code Snippets**: Show code examples from projects

---

## SEO & Meta Tags

```html
<head>
  <title>Mohammed Mazin Cheriyan | Backend Developer & ML Enthusiast</title>
  <meta name="description" content="Portfolio of Mohammed Mazin Cheriyan - Masters student in Computer Application, Backend Developer specializing in .NET, FastAPI, and Express.js. Open to internships." />
  <meta name="keywords" content="Backend Developer, Software Engineer, .NET Developer, Python Developer, Portfolio, MCA Student" />
  <meta property="og:title" content="Mohammed Mazin Cheriyan - Portfolio" />
  <meta property="og:description" content="Backend Developer & ML Enthusiast | Open to Internships" />
  <meta property="og:image" content="[Preview Image URL]" />
  <meta name="twitter:card" content="summary_large_image" />
</head>
```

---

## Notes for Cursor AI

1. Use **React functional components** with hooks
2. Implement **smooth scroll behavior** for navigation
3. All animations should be **performant** (use transform and opacity)
4. Make the design **fully responsive** with mobile-first approach
5. Use **CSS custom properties** for colors to enable easy theme changes
6. Add **loading states** for resume download
7. Implement **error boundaries** for robust error handling
8. Use **lazy loading** for images to improve performance
9. Add **copy-to-clipboard** functionality for email
10. Ensure all links open in **new tabs** where appropriate

---

## Design References from dark.design

Study these aspects from dark.design featured sites:
- Use of **subtle gradients** on dark backgrounds
- **Neon accent colors** for CTAs and highlights
- **Glassmorphism** effects on cards
- **Grid patterns** or geometric backgrounds
- **Smooth transitions** between sections
- **Micro-interactions** on hover
- **Typography hierarchy** with bold headings
- **Negative space** for breathing room
- **Glow effects** on interactive elements

---

## Contact Information Placeholders

**Email:** [Your Email Address]
**LinkedIn:** [LinkedIn Profile URL]
**GitHub:** https://github.com/mzziin
**Resume:** [Upload resume.pdf to public folder]
**CS50x Certificate:** [Certificate URL]
**CS50P Certificate:** [Certificate URL]

---

## Final Deliverables

1. Fully functional single-page portfolio website
2. Responsive design (mobile, tablet, desktop)
3. Smooth animations and transitions
4. Dark theme with modern aesthetic
5. All sections properly implemented
6. Downloadable resume functionality
7. Contact links and social media integration
8. Optimized for performance
9. Accessible and SEO-friendly
10. Clean, maintainable code

---

**End of Document**

Good luck with your portfolio website! This should give Cursor everything needed to build a stunning, modern portfolio that showcases your skills and projects effectively.