# Vuyo Portfolio - Complete File Structure

This document lists all files in your portfolio and their purposes.

## 📁 Root Files

| File | Purpose |
|------|---------|
| `App.tsx` | Main application component - handles routing between landing and project pages |
| `index.html` | HTML entry point with SEO meta tags |
| `package.json` | Project dependencies and build scripts |
| `vite.config.ts` | Vite build tool configuration |
| `tsconfig.json` | TypeScript compiler configuration |
| `tsconfig.node.json` | TypeScript config for Node.js files |
| `vercel.json` | Vercel deployment configuration |
| `postcss.config.js` | PostCSS configuration for Tailwind CSS v4 |
| `.gitignore` | Files and folders to exclude from Git |
| `README.md` | Project documentation and overview |
| `DEPLOYMENT.md` | Step-by-step deployment guide |
| `GITHUB_SETUP.md` | GitHub setup and commit instructions |
| `FILE_STRUCTURE.md` | This file - complete file structure documentation |
| `deploy.sh` | Bash script for quick deployment (Mac/Linux) |
| `deploy.bat` | Batch script for quick deployment (Windows) |

## 📁 /components

Main React components for the portfolio.

| File | Purpose |
|------|---------|
| `LandingPage.tsx` | Main landing page container - includes all sections |
| `Hero.tsx` | Hero section with name and tagline |
| `About.tsx` | About section with bio and profile |
| `Work.tsx` | Projects grid with image upload functionality |
| `Contact.tsx` | Contact section with email and social links |
| `ProjectDetail.tsx` | Individual project case study page with design thinking stages |

## 📁 /components/figma

Protected components from Figma Make.

| File | Purpose |
|------|---------|
| `ImageWithFallback.tsx` | Image component with fallback handling (protected - do not edit) |

## 📁 /components/ui

Reusable UI components from shadcn/ui library.

| File | Component |
|------|-----------|
| `button.tsx` | Button component |
| `card.tsx` | Card component |
| `input.tsx` | Input field component |
| `label.tsx` | Form label component |
| `separator.tsx` | Visual separator |
| `badge.tsx` | Badge component |
| `avatar.tsx` | Avatar component |
| `dialog.tsx` | Modal dialog |
| `dropdown-menu.tsx` | Dropdown menu |
| `sheet.tsx` | Slide-in panel |
| `tabs.tsx` | Tabbed interface |
| `tooltip.tsx` | Tooltip popover |
| `accordion.tsx` | Collapsible accordion |
| `alert.tsx` | Alert notifications |
| `alert-dialog.tsx` | Alert modal |
| `aspect-ratio.tsx` | Aspect ratio container |
| `breadcrumb.tsx` | Breadcrumb navigation |
| `calendar.tsx` | Date picker calendar |
| `carousel.tsx` | Image carousel |
| `chart.tsx` | Data visualization charts |
| `checkbox.tsx` | Checkbox input |
| `collapsible.tsx` | Collapsible content |
| `command.tsx` | Command palette |
| `context-menu.tsx` | Right-click context menu |
| `drawer.tsx` | Slide-in drawer |
| `form.tsx` | Form wrapper |
| `hover-card.tsx` | Hover preview card |
| `input-otp.tsx` | OTP input field |
| `menubar.tsx` | Menu bar navigation |
| `navigation-menu.tsx` | Navigation menu |
| `pagination.tsx` | Pagination controls |
| `popover.tsx` | Popover component |
| `progress.tsx` | Progress bar |
| `radio-group.tsx` | Radio button group |
| `resizable.tsx` | Resizable panels |
| `scroll-area.tsx` | Custom scrollable area |
| `select.tsx` | Select dropdown |
| `sidebar.tsx` | Sidebar navigation |
| `skeleton.tsx` | Loading skeleton |
| `slider.tsx` | Range slider |
| `sonner.tsx` | Toast notifications |
| `switch.tsx` | Toggle switch |
| `table.tsx` | Data table |
| `textarea.tsx` | Multi-line text input |
| `toggle.tsx` | Toggle button |
| `toggle-group.tsx` | Toggle button group |
| `use-mobile.ts` | Mobile detection hook |
| `utils.ts` | Utility functions |

## 📁 /styles

Global styles and CSS configuration.

| File | Purpose |
|------|---------|
| `globals.css` | Global styles, Tailwind CSS v4 configuration, and design tokens |

## 📁 /public

Static assets served directly.

| File | Purpose |
|------|---------|
| `favicon.svg` | Website favicon icon |

## 📁 Hidden/Config Files

| File | Purpose |
|------|---------|
| `.git/` | Git version control data (auto-generated) |
| `node_modules/` | NPM packages (auto-generated, not committed) |
| `dist/` | Build output (auto-generated, not committed) |

## File Count Summary

- **Root files**: 15
- **Main components**: 6
- **UI components**: 45+
- **Style files**: 1
- **Config files**: 6
- **Documentation**: 4

**Total**: ~77 files (excluding node_modules and build output)

## Key Features by File

### Edit Mode Feature
- **App.tsx** - Edit mode toggle button
- **Work.tsx** - Project image upload
- **ProjectDetail.tsx** - Project screen upload

### Navigation
- **App.tsx** - View switching (landing ↔ project)
- **LandingPage.tsx** - Section navigation
- **ProjectDetail.tsx** - Back to home

### Content Management
- **Work.tsx** - Projects array with metadata
- **ProjectDetail.tsx** - Project data object with case studies

### Styling
- **globals.css** - Dark theme, colors, typography
- **All components** - Tailwind utility classes

## Files You Can Edit

✅ **Safe to edit**:
- `App.tsx` - Add features, modify layout
- `components/Hero.tsx` - Update hero content
- `components/About.tsx` - Update bio, profile image
- `components/Work.tsx` - Add/remove projects
- `components/ProjectDetail.tsx` - Update project case studies
- `components/Contact.tsx` - Update contact info
- `styles/globals.css` - Customize colors, spacing

⚠️ **Edit with caution**:
- `components/ui/*` - These are library components
- `package.json` - Only add dependencies when needed
- `vite.config.ts` - Only if you know what you're doing
- `tsconfig.json` - TypeScript configuration

🚫 **Do not edit**:
- `components/figma/ImageWithFallback.tsx` - Protected system file
- `node_modules/*` - Auto-generated
- `.git/*` - Git internal files

## Adding New Files

### New Component
```tsx
// components/NewComponent.tsx
export function NewComponent() {
  return <div>New Component</div>;
}
```

### Import in App
```tsx
import { NewComponent } from './components/NewComponent';
```

### New Page
1. Create component in `/components`
2. Add route logic in `App.tsx`
3. Add navigation links

## Deployment Files

These files ensure smooth deployment to Vercel:

- ✅ `vercel.json` - Vercel configuration
- ✅ `package.json` - Build scripts
- ✅ `vite.config.ts` - Build optimization
- ✅ `index.html` - Entry point
- ✅ `.gitignore` - Exclude unnecessary files

---

## Quick Reference

**Run development server**:
```bash
npm run dev
```

**Build for production**:
```bash
npm run build
```

**Preview production build**:
```bash
npm run preview
```

**Deploy to Vercel**:
```bash
vercel --prod
```

---

Your portfolio is complete and ready for deployment! 🚀
