# GitHub Setup & Deployment Guide

Complete step-by-step guide to commit and transfer your portfolio to GitHub, then deploy to Vercel.

## Step 1: Prepare Git Repository

Open your terminal in the project root directory and run these commands:

### Initialize Git
```bash
git init
```

### Add all files
```bash
git add .
```

### Check what will be committed
```bash
git status
```

You should see all your project files listed in green.

### Commit your changes
```bash
git commit -m "Initial commit: Vuyo Portfolio with Edit Mode feature"
```

## Step 2: Create GitHub Repository

1. **Go to GitHub**:
   - Visit [https://github.com/new](https://github.com/new)
   - Or click the "+" icon in the top right → "New repository"

2. **Repository Settings**:
   - **Repository name**: `vuyo-portfolio` (or your preferred name)
   - **Description**: "UI/UX Design Portfolio with dark theme and Edit Mode"
   - **Visibility**: Choose Public or Private
   - **DO NOT** check "Initialize this repository with a README"
   - **DO NOT** add .gitignore or license (we already have them)

3. **Click "Create repository"**

## Step 3: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

### Add GitHub as remote origin
```bash
git remote add origin https://github.com/YOUR_USERNAME/vuyo-portfolio.git
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Verify remote was added
```bash
git remote -v
```

### Rename branch to main (if needed)
```bash
git branch -M main
```

### Push to GitHub
```bash
git push -u origin main
```

Enter your GitHub credentials if prompted.

## Step 4: Verify Upload

1. **Refresh your GitHub repository page**
2. **You should see all your files**:
   - ✅ /components folder
   - ✅ /styles folder
   - ✅ App.tsx
   - ✅ index.html
   - ✅ package.json
   - ✅ README.md
   - ✅ And all other files

## Step 5: Deploy to Vercel

### Option A: Via Vercel Dashboard (Easiest)

1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up/Login** with your GitHub account
3. **Click "Add New..." → "Project"**
4. **Import your repository**:
   - Select your GitHub repository (`vuyo-portfolio`)
   - Vercel will auto-detect the framework (Vite)
5. **Configure (should be auto-filled)**:
   - Framework Preset: **Vite**
   - Root Directory: **./** 
   - Build Command: **npm run build**
   - Output Directory: **dist**
   - Install Command: **npm install**
6. **Click "Deploy"**
7. **Wait 1-2 minutes** for deployment
8. **Your site is live!** 🎉

You'll get a URL like: `https://vuyo-portfolio-xxxx.vercel.app`

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (from project root)
vercel

# Deploy to production
vercel --prod
```

## Step 6: Future Updates

Whenever you make changes:

```bash
# Check what changed
git status

# Add changed files
git add .

# Commit changes
git commit -m "Description of your changes"

# Push to GitHub
git push

# Vercel automatically deploys! ✨
```

## Common Issues & Solutions

### Issue: "Permission denied (publickey)"
**Solution**: Set up SSH keys or use HTTPS with a personal access token
- Go to GitHub Settings → Developer settings → Personal access tokens
- Generate a new token with `repo` scope
- Use token as password when pushing

### Issue: "Git command not found"
**Solution**: Install Git
- Windows: Download from [git-scm.com](https://git-scm.com)
- Mac: `brew install git`
- Linux: `sudo apt-get install git`

### Issue: "Remote origin already exists"
**Solution**: 
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/vuyo-portfolio.git
```

### Issue: Build fails on Vercel
**Solution**: Check the build logs in Vercel dashboard
- Usually it's a missing dependency or TypeScript error
- Test locally first: `npm run build`

## Quick Command Reference

```bash
# One-time setup
git init
git add .
git commit -m "Initial commit: Vuyo Portfolio"
git remote add origin https://github.com/YOUR_USERNAME/vuyo-portfolio.git
git branch -M main
git push -u origin main

# For updates
git add .
git commit -m "Update: your description"
git push
```

## Your Portfolio Structure

```
vuyo-portfolio/
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Hero.tsx
│   ├── LandingPage.tsx
│   ├── ProjectDetail.tsx
│   ├── Work.tsx
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   └── ui/ (shadcn components)
├── styles/
│   └── globals.css
├── public/
│   └── favicon.svg
├── App.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── vercel.json
├── postcss.config.js
├── .gitignore
├── README.md
├── DEPLOYMENT.md
└── GITHUB_SETUP.md
```

## After Deployment

✅ **Your portfolio is live!**
✅ **Edit Mode works** - upload images directly from browser
✅ **Auto-deploys** on every push to GitHub
✅ **Free SSL certificate** from Vercel
✅ **Global CDN** for fast loading worldwide

## Need Help?

- GitHub Docs: [https://docs.github.com](https://docs.github.com)
- Vercel Docs: [https://vercel.com/docs](https://vercel.com/docs)
- Git Basics: [https://git-scm.com/doc](https://git-scm.com/doc)

---

## Checklist

- [ ] Git initialized
- [ ] All files committed
- [ ] GitHub repository created
- [ ] Remote origin added
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project deployed to Vercel
- [ ] Deployment successful
- [ ] Portfolio tested and working

**Your portfolio is ready to share with the world!** 🚀
