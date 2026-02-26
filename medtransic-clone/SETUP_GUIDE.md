# Quick Setup Guide

## 🚀 Get Started in 3 Minutes

### Step 1: Install Dependencies

```bash
cd medtransic-clone
npm install
```

This will install:
- React & React DOM
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React Icons

### Step 2: Start Development Server

```bash
npm run dev
```

Your site will be live at: **http://localhost:5173**

### Step 3: Open in Browser

Navigate to `http://localhost:5173` and you should see the complete Medtransic clone!

## 📋 What's Included

✅ **13 Complete Sections:**
1. Sticky Navbar with Dropdowns
2. Hero with "98% Approval Rate" Badge
3. Stats Grid (4 metrics)
4. Revenue Cycle Services
5. How It Works (4 steps)
6. 8 Medical Specialties
7. EHR Partners
8. Blue CTA Section
9. Blog Cards (3 articles)
10. MIPS Compliance
11. Newsletter Form
12. 4-Column Footer
13. All Animations & Interactions

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:

```js
colors: {
  primary: '#0f1e3d',  // Your navy blue
  accent: '#2563eb',   // Your bright blue
}
```

### Update Content

Edit `src/constants/index.ts` to change:
- Navigation links
- Service descriptions
- Blog posts
- Footer links

### Add New Sections

1. Create file in `src/components/sections/YourSection.tsx`
2. Import in `src/App.tsx`
3. Add to the component tree

## 🛠️ Build for Production

```bash
npm run build
```

This creates a `dist/` folder ready to deploy!

## 🌐 Deploy

### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Option 2: Netlify

Drag and drop the `dist/` folder to Netlify!

## ❓ Common Issues

### Issue: Port 5173 already in use

**Solution:**
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

### Issue: TypeScript errors

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Issue: Images not loading

**Solution:**
Check that Unsplash URLs in `src/constants/index.ts` are accessible.

## 📱 Responsive Design

The site is fully responsive:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Test using browser DevTools (F12 → Toggle Device Toolbar)

## 🎯 Next Steps

1. ✅ Review all sections
2. ✅ Customize content in `constants/index.ts`
3. ✅ Test responsive design
4. ✅ Build for production
5. ✅ Deploy to hosting

## 📚 Resources

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite Guide](https://vitejs.dev/guide/)

---

**Need help?** Check the main README.md for detailed documentation!
