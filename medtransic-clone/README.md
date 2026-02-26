# Medtransic Website Clone

A high-fidelity recreation of the Medtransic medical billing website built with modern React technologies.

## 🚀 Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS 3** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons

## ✨ Features

### Implemented Sections

1. **Sticky Navbar** - Blur effect on scroll, nested dropdowns, mobile hamburger menu
2. **Hero Section** - 98% Approval Rate badge, dynamic headline, KPI cards, professional imagery
3. **Stats Grid** - 4 performance metrics with color-coded highlights
4. **Revenue Cycle** - 3 service cards with feature lists
5. **How It Works** - 4-step process flow with numbered cards
6. **Specialties Grid** - 8 medical specialty cards
7. **EHR Partners** - Integration showcase
8. **CTA Section** - Blue gradient call-to-action
9. **Blog Cards** - 3 article previews with images
10. **MIPS Section** - Side-by-side layout with compliance info
11. **Newsletter** - Email subscription form
12. **Footer** - 4-column layout with company info

### Key Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Smooth scroll animations with Framer Motion
- ✅ Interactive dropdowns and hover effects
- ✅ Glassmorphism effects on navbar
- ✅ Professional color scheme (Navy Blue #0f1e3d + Bright Blue #2563eb)
- ✅ Optimized images from Unsplash
- ✅ Type-safe TypeScript implementation
- ✅ Clean component architecture

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Setup

1. **Clone or download the project:**

```bash
cd medtransic-clone
```

2. **Install dependencies:**

```bash
npm install
```

3. **Start development server:**

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

4. **Build for production:**

```bash
npm run build
```

5. **Preview production build:**

```bash
npm run preview
```

## 📁 Project Structure

```
medtransic-clone/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Navigation with dropdowns
│   │   │   └── Footer.tsx          # 4-column footer
│   │   ├── sections/
│   │   │   ├── Hero.tsx            # Hero section with badge
│   │   │   ├── StatsGrid.tsx       # Performance metrics
│   │   │   ├── RevenueCycle.tsx    # Service cards
│   │   │   ├── HowItWorks.tsx      # Process steps
│   │   │   ├── SpecialtiesGrid.tsx # Medical specialties
│   │   │   ├── EHRPartners.tsx     # EHR integrations
│   │   │   ├── CTASection.tsx      # Call-to-action
│   │   │   ├── BlogCards.tsx       # Blog articles
│   │   │   ├── MIPSSection.tsx     # MIPS compliance
│   │   │   └── Newsletter.tsx      # Email subscription
│   │   └── ui/
│   │       ├── Button.tsx          # Reusable button
│   │       ├── Card.tsx            # Reusable card
│   │       └── Badge.tsx           # Reusable badge
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces
│   ├── constants/
│   │   └── index.ts                # Data & configuration
│   ├── App.tsx                     # Main app component
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Global styles
├── public/                         # Static assets
├── index.html                      # HTML template
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript config
├── tailwind.config.js              # Tailwind config
├── vite.config.ts                  # Vite config
└── README.md                       # This file
```

## 🎨 Color Palette

```css
--primary: #0f1e3d         /* Dark Navy Blue */
--primary-light: #1a2744   /* Lighter Navy */
--accent: #2563eb          /* Bright Blue */
--accent-hover: #1d4ed8    /* Darker Blue */
```

## 🧩 Component Usage

### Button Component

```tsx
import Button from './components/ui/Button';

<Button variant="primary" size="lg" icon={ArrowRight}>
  Click Me
</Button>
```

### Card Component

```tsx
import Card from './components/ui/Card';

<Card hover gradient>
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

### Badge Component

```tsx
import Badge from './components/ui/Badge';
import { CheckCircle2 } from 'lucide-react';

<Badge icon={CheckCircle2} color="green">
  98% Approval Rate
</Badge>
```

## 📝 Customization

### Updating Content

Edit `/src/constants/index.ts` to modify:
- Navigation links
- Statistics
- Services
- Specialties
- Blog posts
- Footer columns

### Changing Colors

Edit `/tailwind.config.js` to customize the color scheme:

```js
colors: {
  primary: {
    DEFAULT: '#0f1e3d',
    light: '#1a2744',
  },
  accent: {
    DEFAULT: '#2563eb',
    hover: '#1d4ed8',
  },
}
```

### Adding Sections

1. Create new component in `/src/components/sections/`
2. Import and add to `/src/App.tsx`
3. Update types in `/src/types/index.ts` if needed

## 🌐 Deployment

### Vercel

```bash
npm run build
# Deploy the 'dist' folder
```

### Netlify

```bash
npm run build
# Deploy the 'dist' folder with build command: npm run build
```

## 📸 Screenshots

The clone accurately matches the original Medtransic.com design including:
- Dark navy/blue color scheme
- Professional medical imagery
- Smooth animations
- Responsive layout
- All 13 major sections

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Technologies Used

- **Vite** - Fast build tool and dev server
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## 📄 License

This is a practice/educational project recreating Medtransic.com's design.

## 🙏 Credits

- Original design: [Medtransic.com](https://medtransic.com)
- Images: [Unsplash](https://unsplash.com)
- Icons: [Lucide](https://lucide.dev)

---

**Built with ❤️ for practice and learning**
