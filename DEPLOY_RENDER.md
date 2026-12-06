# Render.com Deployment Guide for MUJA Products

## ✅ Fixed Configuration

### 1. `next.config.js` - Added standalone output
```javascript
output: 'standalone',
images: { unoptimized: true }
```

### 2. `render.yaml` - Auto-deploy config
```yaml
services:
  - type: web
    name: muja-products
    runtime: node
    rootDir: muja-nextjs
    buildCommand: npm install && npm run build
    startCommand: npm start
    envVars:
      - key: NODE_VERSION
        value: 18
      - key: NODE_OPTIONS
        value: --max-old-space-size=512
```

---

## 🚀 Deploy Steps

### Option 1: Render Dashboard (Manual)
1. Push code to GitHub
2. Go to [dashboard.render.com](https://dashboard.render.com)
3. **New** → **Web Service**
4. Connect GitHub repo
5. Settings:
   - **Name**: `muja-products`
   - **Root Directory**: `muja-nextjs` (if mono-repo)
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Node Version**: `18`
6. **Create Web Service**

### Option 2: render.yaml (Auto)
1. Push `render.yaml` to repo root
2. Render Dashboard → **New** → **Blueprint**
3. Select repo → **Apply**
4. Auto-detects config from `render.yaml`

---

## 🔧 Build Process

```bash
# Local test (run before deploy)
cd muja-nextjs
npm run build
npm start
# Test http://localhost:3000
```

### What `output: 'standalone'` does:
- Creates `.next/standalone/` folder with only production files
- Reduces deployment size ~80%
- Faster cold starts on Render
- Includes only needed node_modules

---

## 🐛 Troubleshooting

| Error | Fix |
|-------|-----|
| `Error: listen EADDRINUSE` | Render sets PORT automatically, `next start` handles it |
| `Out of memory` | Added `NODE_OPTIONS=--max-old-space-size=512` |
| `Sharp not found` | `images.unoptimized: true` disables image optimization |
| `Module not found` | Check `rootDir: muja-nextjs` in render.yaml |
| `Build timeout` | Free tier 15min limit - `standalone` speeds up build |

---

## 📊 Render Free Tier Limits
- **RAM**: 512 MB
- **CPU**: Shared
- **Build time**: 15 minutes
- **Bandwidth**: 100 GB/month
- **Sleeps after 15 min inactivity** (cold start ~10-30s)

---

## ✅ Pre-deploy Checklist

- [ ] `npm run build` works locally
- [ ] `npm start` works locally  
- [ ] `.gitignore` includes `.next/`, `node_modules/`
- [ ] `render.yaml` in repo root (optional)
- [ ] `next.config.js` has `output: 'standalone'`
- [ ] Push to GitHub
- [ ] Deploy on Render

---

## 🔗 Alternative: Vercel (Recommended)

If Render keeps failing, Vercel is zero-config for Next.js:

```bash
# 1. Push to GitHub
# 2. Go to vercel.com → Import Project
# 3. Deploy - Done in 60 seconds
```

**Benefits**: No config needed, ISR support, Image Optimization, Edge Functions, Custom domains free.