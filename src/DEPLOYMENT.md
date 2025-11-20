# Deployment Guide for Vercel

This guide will help you deploy your Vuyo UI/UX Portfolio to Vercel.

## Prerequisites

- GitHub account
- Vercel account (free tier is sufficient)
- Git installed on your computer

## Step 1: Prepare Your Repository

1. **Initialize Git** (if not already done):
```bash
git init
```

2. **Add all files**:
```bash
git add .
```

3. **Commit your changes**:
```bash
git commit -m "Initial commit - Vuyo Portfolio"
```

4. **Create a GitHub repository**:
   - Go to [GitHub](https://github.com/new)
   - Create a new repository (e.g., "vuyo-portfolio")
   - Don't initialize with README (we already have one)

5. **Push to GitHub**:
```bash
git remote add origin https://github.com/YOUR_USERNAME/vuyo-portfolio.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign in or create an account

2. **Import Project**:
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Choose your GitHub repository

3. **Configure Project**:
   - **Framework Preset**: Vite
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Deploy**:
   - Click "Deploy"
   - Wait for deployment to complete (usually 1-2 minutes)
   - Your site will be live at `https://your-project-name.vercel.app`

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

4. **Follow the prompts**:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? Press Enter (uses folder name)
   - In which directory is your code located? Press Enter (current directory)

5. **Deploy to production**:
```bash
vercel --prod
```

## Step 3: Custom Domain (Optional)

1. **In Vercel Dashboard**:
   - Go to your project
   - Click "Settings" → "Domains"
   - Add your custom domain
   - Follow DNS configuration instructions

2. **Update DNS**:
   - Add the provided records to your domain registrar
   - Wait for DNS propagation (can take up to 48 hours)

## Environment Variables (If Needed)

If you add any environment variables in the future:

1. **In Vercel Dashboard**:
   - Go to Settings → Environment Variables
   - Add your variables (e.g., API keys)
   - Redeploy your project

## Automatic Deployments

Vercel automatically deploys your site when you push to GitHub:

- **Push to `main` branch** → Production deployment
- **Push to other branches** → Preview deployment

## Testing Before Deployment

1. **Build locally**:
```bash
npm run build
```

2. **Preview build**:
```bash
npm run preview
```

3. **Open** [http://localhost:4173](http://localhost:4173)

## Troubleshooting

### Build Fails

- Check Node.js version (should be 18+)
- Run `npm install` to ensure all dependencies are installed
- Check for TypeScript errors: `npm run build`

### Images Not Loading

- Ensure images are in the `public` folder or properly imported
- Check image URLs are correct
- For base64 images from Edit Mode, they should work automatically

### CSS Not Applied

- Ensure `globals.css` is imported in `App.tsx`
- Check PostCSS configuration is correct
- Verify Tailwind v4 is installed

## Performance Optimization

Your portfolio is already optimized with:
- ✅ Code splitting
- ✅ Minification
- ✅ Tree shaking
- ✅ Lazy loading
- ✅ Image optimization (via Unsplash CDN)

## Updating Your Portfolio

1. **Make changes locally**
2. **Test changes**:
```bash
npm run dev
```

3. **Commit and push**:
```bash
git add .
git commit -m "Update portfolio content"
git push
```

4. **Vercel automatically deploys** your changes

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)

## Your Deployment URLs

After deployment, you'll have:
- **Production**: `https://your-project-name.vercel.app`
- **Preview branches**: Automatic URLs for each branch
- **Custom domain**: (if configured)

---

## Quick Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] GitHub repository is public (or Vercel has access)
- [ ] Vercel account created
- [ ] Project imported to Vercel
- [ ] Build settings configured
- [ ] Deployment successful
- [ ] Custom domain added (optional)
- [ ] Portfolio tested and working

Your portfolio is now live! 🎉
