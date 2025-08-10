# Vercel Deployment Guide

Your portfolio is now ready for Vercel deployment! Here's how to deploy it:

## 🚀 Quick Deploy

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   git push origin main
   ```

2. **Go to [vercel.com](https://vercel.com)** and sign in with your GitHub account

3. **Click "New Project"**

4. **Import your GitHub repository**:
   - Select your portfolio repository
   - Vercel will automatically detect it's a Vite project

5. **Configure the project**:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

6. **Click "Deploy"**

### Option 2: Deploy via Vercel CLI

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

## ⚙️ Configuration Files

Your project now includes:

- **`vercel.json`**: Optimized Vercel configuration
- **`.vercelignore`**: Excludes unnecessary files from deployment
- **`vite.config.ts`**: Production-optimized build settings

## 🔧 Build Optimization

Your build is now optimized with:

- **Code splitting**: Separate chunks for React, Framer Motion, and Icons
- **Minification**: Terser for smaller bundle sizes
- **No source maps**: Faster builds and smaller deployment size
- **Asset caching**: Long-term caching for static assets

## 📱 Environment Variables

If you need to add environment variables:

1. Go to your Vercel project dashboard
2. Navigate to Settings → Environment Variables
3. Add any required variables (like Formspree keys)

## 🚀 Automatic Deployments

- **Every push to `main` branch** will trigger a new deployment
- **Preview deployments** are created for pull requests
- **Rollback** to previous versions is available in the dashboard

## 📊 Performance

Your portfolio should achieve:
- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices, SEO)
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🔍 Troubleshooting

### Build Errors
- Check the build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify TypeScript compilation passes locally

### Runtime Errors
- Check browser console for client-side errors
- Verify environment variables are set correctly
- Check network requests in browser dev tools

### Performance Issues
- Use Vercel Analytics to monitor Core Web Vitals
- Check bundle analyzer for large dependencies
- Optimize images and assets

## 🌐 Custom Domain

To add a custom domain:

1. Go to your Vercel project dashboard
2. Navigate to Settings → Domains
3. Add your domain and follow DNS configuration instructions

## 📈 Monitoring

Vercel provides:
- **Real-time analytics**
- **Performance monitoring**
- **Error tracking**
- **Uptime monitoring**

## 🎉 Success!

Once deployed, your portfolio will be available at:
- **Vercel URL**: `https://your-project.vercel.app`
- **Custom Domain**: `https://yourdomain.com` (if configured)

Your portfolio is now production-ready with professional-grade performance and reliability! 🚀
