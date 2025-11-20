# 🚀 Quick Start - Deploy in 5 Minutes

Get your portfolio live on the internet in just 5 minutes!

## Prerequisites
- [x] Code files ready
- [ ] GitHub account ([Sign up free](https://github.com/join))
- [ ] Vercel account ([Sign up free](https://vercel.com/signup))

---

## Step 1: Push to GitHub (2 minutes)

### Option A: Use the deployment script

**Windows:**
```bash
deploy.bat
```

**Mac/Linux:**
```bash
chmod +x deploy.sh
./deploy.sh
```

### Option B: Manual commands

```bash
# 1. Initialize Git
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit: Vuyo Portfolio"

# 4. Create repository on GitHub
# Go to: https://github.com/new
# Repository name: vuyo-portfolio
# Click "Create repository"

# 5. Connect and push (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/vuyo-portfolio.git
git branch -M main
git push -u origin main
```

✅ **Done!** Your code is now on GitHub.

---

## Step 2: Deploy to Vercel (3 minutes)

1. **Go to [vercel.com/new](https://vercel.com/new)**

2. **Click "Import Git Repository"**

3. **Select your repository**: `vuyo-portfolio`

4. **Configure project** (auto-detected):
   - Framework: Vite ✅
   - Build Command: `npm run build` ✅
   - Output Directory: `dist` ✅

5. **Click "Deploy"** 🚀

6. **Wait 1-2 minutes** ⏱️

7. **Your portfolio is LIVE!** 🎉

You'll get a URL like: `https://vuyo-portfolio-xxxx.vercel.app`

---

## Step 3: Share Your Portfolio

Your portfolio is now live at your Vercel URL!

**Copy your URL and share it:**
- 📧 Email signature
- 💼 LinkedIn
- 🐦 Twitter/X
- 📱 Instagram bio
- 📄 Resume

---

## Future Updates

Whenever you make changes:

```bash
git add .
git commit -m "Update: describe your changes"
git push
```

Vercel automatically redeploys! ✨ (takes ~1 minute)

---

## Custom Domain (Optional)

Want your own domain like `vuyo.design`?

1. **Buy domain** from:
   - Namecheap ($10/year)
   - Google Domains ($12/year)
   - GoDaddy ($12/year)

2. **In Vercel**:
   - Go to Project → Settings → Domains
   - Add your domain
   - Follow DNS instructions

3. **Wait for DNS propagation** (up to 48 hours)

---

## Troubleshooting

### "Git command not found"
**Install Git:**
- Windows: [git-scm.com](https://git-scm.com)
- Mac: `brew install git`
- Linux: `sudo apt-get install git`

### "Permission denied"
**Use HTTPS instead of SSH:**
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/vuyo-portfolio.git
```

### "Build failed on Vercel"
**Test locally first:**
```bash
npm install
npm run build
```

Fix any errors shown, then push again.

---

## Important Files

| File | Don't Touch | Can Edit |
|------|------------|----------|
| `App.tsx` | | ✅ |
| `components/Work.tsx` | | ✅ |
| `components/ProjectDetail.tsx` | | ✅ |
| `components/figma/ImageWithFallback.tsx` | 🚫 | |
| `package.json` | | ⚠️ (dependencies only) |

---

## Getting Help

- 📖 **Detailed guide**: See `GITHUB_SETUP.md`
- 📖 **File structure**: See `FILE_STRUCTURE.md`
- 📖 **Deployment**: See `DEPLOYMENT.md`
- 🌐 **Vercel docs**: [vercel.com/docs](https://vercel.com/docs)
- 🌐 **GitHub docs**: [docs.github.com](https://docs.github.com)

---

## That's It!

Your portfolio is now:
- ✅ Version controlled (Git)
- ✅ Backed up (GitHub)
- ✅ Live on the internet (Vercel)
- ✅ Auto-deploys on updates
- ✅ Has free SSL certificate
- ✅ Globally distributed (CDN)

**Total time: ~5 minutes** ⚡

---

## Next Steps

- [ ] Add your custom projects
- [ ] Upload your own images using Edit Mode
- [ ] Update your bio and contact info
- [ ] Share your portfolio URL
- [ ] (Optional) Add custom domain

**Your portfolio is ready to impress!** 🌟
