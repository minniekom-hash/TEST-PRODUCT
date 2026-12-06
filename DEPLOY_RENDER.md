# 🚀 MUJA Products - Render.com Deployment Guide

## ✅ Pre-Deploy Checklist

Before pushing to GitHub, verify locally:

```bash
cd D:\00000\0\muja-nextjs

# Install dependencies
npm install

# Run build (must succeed)
npm run build

# Test production server locally
npm start
# Open http://localhost:3000 in your browser
```

---

## 📦 Step 1: Push to GitHub

### Option A: Using GitHub Desktop (Recommended for beginners)

1. Download and install [GitHub Desktop](https://desktop.github.com/)
2. Open GitHub Desktop → **File → Add Local Repository...**
3. Select folder: `D:\00000\0\muja-nextjs`
4. Click **"Create a new Repository & Add..."**
5. Set repository name: `muja-nextjs` (or your preferred name)
6. In the **Summary** field, type: `Initial commit`
7. Click **"Commit to main"**
8. Click **"Publish repository"** (blue button at top)
9. Keep repository **Public** or **Private** (your choice)
10. Click **"Publish Repository"**

### Option B: Using Command Line

```bash
cd D:\00000\0\muja-nextjs
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/muja-nextjs.git
git push -u origin main
```

*(Replace `YOUR_USERNAME` with your actual GitHub username)*

---

## ☁️ Step 2: Deploy on Render.com

### Option 1: Using render.yaml (Auto-configure)

1. Go to [dashboard.render.com](https://dashboard.render.com)
2. Click **"New +" → "Blueprint"**
3. Connect your GitHub account
4. Select the `muja-nextjs` repository
5. Render will auto-detect `render.yaml` and configure everything
6. Click **"Apply"**
7. Wait for deployment (2-5 minutes)

### Option 2: Manual Web Service

1. Go to [dashboard.render.com](https://dashboard.render.com)
2. Click **"New +" → "Web Service"**
3. Connect GitHub and select `muja-nextjs` repository
4. Configure settings:

| Setting | Value |
|---------|-------|
| **Name** | `muja-products` |
| **Environment** | `Node` |
| **Region** | Choose closest to you |
| **Branch** | `main` |
| **Root Directory** | `.` (leave default) |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |
| **Node Version** | `18` |

5. Add Environment Variables (if any):
   - `NEXT_TELEMETRY_DISABLED` = `1`
   - `NODE_ENV` = `production`
   - `NODE_OPTIONS` = `--max-old-space-size=512`

6. Click **"Create Web Service"**
7. Wait for deployment to complete

---

## 🔗 Your Live Site

After deployment, Render will give you a URL like:
```
https://muja-products.onrender.com
```

---

## 📁 Project Structure

```
muja-nextjs/
├── public/                 # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Home page
│   │   └── cart/           # Cart page
│   ├── components/         # React components
│   ├── context/            # CartContext
│   ├── lib/                # Product data
│   └── types/              # TypeScript types
├── .gitignore              # Git ignore rules
├── .dockerignore           # Docker ignore rules
├── .env.example            # Environment variable template
├── Dockerfile              # Container deployment (backup)
├── next.config.js          # Next.js config (standalone output)
├── package.json            # Dependencies & scripts
├── render.yaml             # Render.com auto-deploy config
├── tsconfig.json           # TypeScript config
└── README.md               # Project documentation
```

---

## 🐛 Troubleshooting

| Error | Solution |
|-------|----------|
| Build timeout (>15 min) | Render free tier limit. Use `output: 'standalone'` (already configured) |
| Out of memory | `NODE_OPTIONS=--max-old-space-size=512` already set in render.yaml |
| Image optimization errors | `unoptimized: true` already set in next.config.js |
| Module not found | Check `rootDir: .` in render.yaml |
| `EADDRINUSE` | Render sets PORT automatically; `next start` handles it |

---

## 🔄 Updating After Deployment

1. Make changes to your code locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your changes"
   git push
   ```
3. Render will **auto-deploy** on every push to `main`

---

## 🌐 Alternative: Vercel (Zero-Config)

If Render has issues, Vercel is recommended for Next.js:

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **"Add New → Project"**
4. Import your GitHub repository
5. Click **"Deploy"** - done in 60 seconds
