# Carlos Querales · Developer Portfolio

A modern, production-quality personal developer portfolio built with **HTML5**, **CSS3** (Grid + Flexbox), and **Vanilla JavaScript (ES6+)**.

---

## 📁 Project Structure

```
portfolio/
│
├── index.html          ← Main HTML document (semantic, accessible)
├── css/
│   └── styles.css      ← All styles (CSS variables, grid, flexbox, animations)
├── js/
│   └── main.js         ← All JavaScript (ES6+, no dependencies)
├── images/             ← Place hero + about images here (see prompts below)
└── README.md           ← This file
```

---

## 🚀 Getting Started

No build step or dependencies required. Simply open `index.html` in a browser:

```bash
# Option A — open directly
open index.html

# Option B — serve locally (recommended to avoid CORS issues)
npx serve .
# or
python3 -m http.server 8080
```

---

## 🖼️ AI Image Prompts

Two placeholder areas are waiting for AI-generated images. Generate them with your preferred AI image tool (Midjourney, DALL·E 3, Firefly, etc.) and save them to the `/images/` folder.

### Hero Image — `images/hero.jpg`
> Modern developer workspace, laptop with code editor open showing JavaScript, futuristic UI dashboards glowing on secondary screens, dark modern minimal office, cinematic dramatic side-lighting, deep navy and electric-blue tones, shallow depth of field, photorealistic, 4K, editorial tech aesthetic

Replace the `<div class="hero-img-placeholder">` in `index.html` with:
```html
<img src="images/hero.jpg" alt="Carlos's developer workspace" class="hero-img" />
```

### About Illustration — `images/about-illustration.png`
> Modern flat illustration of a software engineer sitting at a dual-monitor workstation, surrounded by floating UI cards showing cloud infrastructure dashboards, API integrations, and collaboration tools; clean vector style; navy blue and electric blue color palette; isometric perspective; Stripe/Linear aesthetic

Replace the `<div class="about-img-placeholder">` in `index.html` with:
```html
<img src="images/about-illustration.png" alt="Software engineering illustration" class="about-img" />
```

---

## ✅ Features

| Feature | Implementation |
|---|---|
| Sticky navbar | `scroll` event + `.scrolled` class + CSS `backdrop-filter` |
| Mobile hamburger | Toggle `.open` class, body scroll lock, outside-click close |
| Smooth scrolling | Custom `scrollTo` with navbar offset |
| Scroll-reveal | `IntersectionObserver` + CSS transitions |
| Staggered reveals | CSS `transition-delay` utility classes |
| Typing effect | Vanilla JS typewriter with erase cycle |
| Active nav link | `IntersectionObserver` on `<section>` elements |
| Contact form | Frontend validation + simulated send |
| Dynamic year | `new Date().getFullYear()` in footer |

---

## 🎨 Design Tokens

All visual values live as CSS custom properties in `:root {}`:

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#2563eb` | Buttons, links, accents |
| `--color-accent` | `#22c55e` | Badges, status indicators |
| `--color-bg-dark` | `#0f172a` | Dark sections, navbar |
| `--color-bg-light` | `#f8fafc` | Light sections |
| `--font-display` | Syne | Headings, logo, labels |
| `--font-body` | DM Sans | Body copy, UI text |

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Changes |
|---|---|---|
| Desktop | > 960px | Two-column layouts, full nav |
| Tablet | ≤ 960px | Single-column, hamburger menu |
| Mobile | ≤ 600px | Reduced spacing, stacked buttons |

---

## 🔧 Personalisation Checklist

Before deploying, update these placeholders in `index.html`:

- [ ] LinkedIn URL: `https://linkedin.com/in/your-profile`
- [ ] GitHub URL: `https://github.com/your-username`
- [ ] Email: `your@email.com`
- [ ] Hero + About images (see AI prompts above)
- [ ] Connect contact form to a service (Formspree, EmailJS, etc.)

---

## 📦 Deployment

The site is a static bundle — deploy anywhere:

- **Vercel** → `vercel deploy` or drag-and-drop the folder
- **Netlify** → drag folder to Netlify Drop
- **GitHub Pages** → push to `main` and enable Pages in repo settings
- **Any static host** → upload all files to the web root

---

## 🛠️ Tech Stack

- **HTML5** — semantic elements, ARIA attributes, accessibility
- **CSS3** — custom properties, Grid, Flexbox, `@keyframes`, `backdrop-filter`
- **Vanilla JavaScript (ES6+)** — `IntersectionObserver`, `async/await`-ready, no frameworks

---

## 📄 License

Personal use. © Carlos M. Querales Daza.
