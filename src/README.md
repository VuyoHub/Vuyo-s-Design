# Vuyo's UI/UX Design Portfolio

A modern, dark-themed portfolio website showcasing UI/UX design projects with detailed case studies, featuring the 5 stages of design thinking.

## Features

- 🎨 Dark theme design
- 📱 Fully responsive
- ✏️ Edit Mode for easy image uploads
- 🖼️ Dynamic project showcase
- 📊 Design thinking process breakdown
- 🔗 Figma and live site links
- 💾 Browser-based image storage (base64)

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons
- **Vercel** - Deployment

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd vuyo-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

## Deploying to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Import the project in [Vercel Dashboard](https://vercel.com/new)
3. Vercel will automatically detect the configuration
4. Click "Deploy"

## Edit Mode

The portfolio includes an Edit Mode feature that allows you to:

1. Click the "Edit Mode" button in the top-right corner
2. Upload custom images from your computer for:
   - Project thumbnails in the "My Work" section
   - Project detail screens
3. Images are stored as base64 in the browser (persists across sessions)

## Project Structure

```
/
├── components/
│   ├── About.tsx          # About section
│   ├── Contact.tsx        # Contact section
│   ├── Hero.tsx           # Hero section
│   ├── Work.tsx           # Projects grid
│   ├── ProjectDetail.tsx  # Project case study
│   ├── LandingPage.tsx    # Main landing page
│   └── ui/                # Reusable UI components
├── styles/
│   └── globals.css        # Global styles & Tailwind config
├── App.tsx                # Main app component
├── index.html             # HTML entry point
├── package.json           # Dependencies
├── vite.config.ts         # Vite configuration
└── vercel.json            # Vercel deployment config

```

## Customization

### Update Project Data

Edit `/components/ProjectDetail.tsx` to modify:
- Project titles and descriptions
- Problem statements
- Solutions
- Figma and live site URLs
- Design thinking stages

### Update Work Grid

Edit `/components/Work.tsx` to change:
- Project cards
- Project images
- Categories

### Update About Section

Edit `/components/About.tsx` to customize your bio and profile information.

### Update Contact Information

Edit `/components/Contact.tsx` to update:
- Email address
- Social media links
- Contact information

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this portfolio template for your own projects.

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
