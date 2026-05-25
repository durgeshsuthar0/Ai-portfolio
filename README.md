# ⚡ NeuralArc — AI Portfolio Website
> Parallax-powered, dark-themed, AI-based portfolio — React + Vite

---

## 🗂 Folder Structure

```
ai-portfolio/
├── index.html                    ← Entry HTML (Google Fonts loaded here)
├── package.json                  ← Dependencies & scripts
├── vite.config.js                ← Vite config (port 3000)
│
├── public/
│   └── favicon.svg               ← (Add your favicon here)
│
└── src/
    ├── main.jsx                  ← React DOM root
    ├── App.jsx                   ← Root layout (all sections assembled)
    ├── index.css                 ← Global styles, CSS variables, animations
    │
    ├── components/
    │   ├── CustomCursor.jsx      ← Animated magnetic cursor
    │   ├── Navbar.jsx            ← Fixed navbar + mobile hamburger
    │   ├── ParticleField.jsx     ← Canvas particle network background
    │   └── Footer.jsx            ← Footer with social links
    │
    ├── sections/
    │   ├── HeroSection.jsx       ← Parallax hero + typewriter + 3D card
    │   ├── AboutSection.jsx      ← Code visual + skills + parallax
    │   ├── ServicesSection.jsx   ← 6 animated service cards
    │   ├── WorkSection.jsx       ← Projects with filter tabs
    │   ├── TechSection.jsx       ← Tech stack + marquee scrolling
    │   ├── TestimonialsSection.jsx ← Testimonial carousel
    │   └── ContactSection.jsx    ← Contact form + availability
    │
    └── hooks/
        └── useReveal.js          ← Scroll-triggered animation variants
```

---

## 🚀 Setup & Run

### 1. Create the project
```bash
# If starting fresh, run:
npm create vite@latest ai-portfolio -- --template react
cd ai-portfolio

# Or just use the files from this package
cd ai-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start dev server
```bash
npm run dev
# Opens at http://localhost:3000
```

### 4. Build for production
```bash
npm run build
# Output goes to /dist folder
```

### 5. Preview production build
```bash
npm run preview
```

---

## 🎨 Customization Guide

### Change Your Name / Brand
Edit `src/components/Navbar.jsx` and `src/components/Footer.jsx`:
```jsx
// Change "NeuralArc" to your brand
<span>Your<span style={{ color: 'var(--accent-cyan)' }}>Name</span></span>
```

### Change Colors (index.css)
```css
:root {
  --accent-cyan: #00f5ff;      /* Primary accent — change to your brand color */
  --accent-violet: #8b5cf6;    /* Secondary accent */
  --accent-rose: #f43f5e;      /* Tertiary accent */
  --bg-void: #030508;          /* Background — darkest */
  --bg-deep: #080c14;          /* Background — deep */
  --bg-card: #0d1320;          /* Card backgrounds */
}
```

### Change Fonts (index.html)
Replace the Google Fonts link and update `index.css`:
```css
--font-display: 'YourFont', sans-serif;
--font-body: 'YourBodyFont', sans-serif;
--font-mono: 'YourMono', monospace;
```

### Update Hero Content (HeroSection.jsx)
```jsx
const ROLES = ['Your Role 1', 'Your Role 2', 'Your Role 3']
// Update headline, stats, and CTA links
```

### Update Projects (WorkSection.jsx)
Edit the `PROJECTS` array:
```jsx
const PROJECTS = [
  {
    id: 1,
    title: 'Your Project Name',
    category: 'Your Category',
    year: '2024',
    desc: 'Your project description...',
    tags: ['React', 'Python'],
    accent: '#00f5ff',
    metrics: ['X Users', 'Y Revenue', 'Z Metric'],
    featured: true,   // Shows as large card
  },
  // ...more projects
]
```

### Add Real Photos
In `AboutSection.jsx`, replace the code block visual with an `<img>` tag:
```jsx
<img
  src="/your-photo.jpg"
  alt="Your Name"
  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '20px' }}
/>
```

### Update Contact Info (ContactSection.jsx)
```jsx
{ label: 'Email', value: 'your@email.com', href: 'mailto:your@email.com' },
{ label: 'LinkedIn', value: 'linkedin.com/in/yourname', href: 'https://...' },
{ label: 'GitHub', value: 'github.com/yourname', href: 'https://...' },
```

### Wire Up Contact Form
In `ContactSection.jsx`, replace the simulated API call:
```jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  setStatus('sending')
  
  await fetch('https://your-api.com/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form)
  })
  
  setStatus('sent')
}
```
Options: EmailJS, Resend, Formspree, Netlify Forms, or your own API.

---

## 📦 Key Dependencies

| Package | Purpose |
|---|---|
| `framer-motion` | Page animations, parallax, hover effects |
| `react-intersection-observer` | Scroll-triggered animations |
| `lenis` | Smooth scroll (optional, install separately) |

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel deploy
```

### Netlify
```bash
npm run build
# Drag & drop /dist folder to netlify.com
```

### GitHub Pages
```bash
# In vite.config.js add: base: '/your-repo-name/'
npm run build
# Push /dist to gh-pages branch
```

---

## 🔥 Features

- ✅ Dark cinematic theme with noise texture overlay
- ✅ Custom animated magnetic cursor
- ✅ Canvas particle network (connected nodes)
- ✅ Parallax scroll effects on all sections
- ✅ Typewriter role animation in hero
- ✅ 3D tilt card following mouse in hero
- ✅ Scroll-triggered staggered reveal animations
- ✅ Skill bar animations
- ✅ Infinite marquee tech stack scroll
- ✅ Project filter tabs
- ✅ Interactive testimonial carousel
- ✅ Contact form with validation + success state
- ✅ Responsive mobile layout
- ✅ Custom scrollbar
- ✅ Gradient shimmer text animation
- ✅ Floating badge animations
- ✅ Hover glow effects on cards
- ✅ Glass morphism cards
- ✅ Mobile hamburger menu with slide animation

---

## 💡 Selling Tips

When selling this template:
- Offer customization add-ons (color themes, fonts, real API integration)
- Include 3 color variants: Cyan/Violet (default), Amber/Rose, Lime/Blue
- Upsell: adding Three.js 3D hero scene, or connecting real backend
- License: per-site or unlimited use tiers

---

*Built by NeuralArc — where code meets craft.*
