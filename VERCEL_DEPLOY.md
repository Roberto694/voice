# Deployment instructions for Vocatio PWA on Vercel

## Quick Deploy to Vercel

### Option 1: Using Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: Using Git
1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Select your GitHub repository
5. Vercel will automatically build and deploy

## Build Locally
```bash
npm run build
```

The built files will be in the `dist/` directory.

## PWA Features
- Install as an app on Android, iOS, and Windows
- Works offline with cached content
- Uses service workers for better performance

## After Deployment
1. Open your Vercel domain
2. On mobile: tap the share menu and select "Add to Home Screen"
3. On desktop: click the install button in the address bar

## Environment
- Node: 18+
- Framework: Expo + React Native Web
- Output: Static site
