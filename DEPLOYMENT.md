# AG-UI Client Deployment Guide

## Deploying to Vercel

### Prerequisites
- A Vercel account (sign up at https://vercel.com)
- Your server must be deployed first (see ag-ui-server/DEPLOYMENT.md)
- Vercel CLI installed (optional): `npm i -g vercel`

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub** (if not already done)
   ```bash
   cd client
   git init
   git add .
   git commit -m "Initial client commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import Project in Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Select the `client` directory as the root directory
   - Framework Preset: Vite
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `dist` (auto-detected)

3. **Configure Environment Variables**
   - In the Vercel project settings, go to "Environment Variables"
   - Add the following variable:
     - Name: `VITE_API_URL`
     - Value: Your deployed server URL (e.g., `https://your-server-name.vercel.app`)
     - Environment: Production (and Preview if needed)

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Visit your deployed site!

### Option 2: Deploy via CLI

1. **Install Vercel CLI** (if not installed)
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from the client directory**
   ```bash
   cd client
   vercel
   ```

4. **Add environment variables**
   ```bash
   vercel env add VITE_API_URL
   ```
   Then paste your server URL when prompted (e.g., `https://your-server-name.vercel.app`)

5. **Deploy to production**
   ```bash
   vercel --prod
   ```

### Local Development with Production Server

If you want to test locally against your production server:

1. Update `.env` file:
   ```
   VITE_API_URL=https://your-server-name.vercel.app
   ```

2. Run dev server:
   ```bash
   npm run dev
   ```

### Important Notes

- The client is built as a static site and served via Vercel's CDN
- Environment variables must be prefixed with `VITE_` to be accessible in the client
- The `VITE_API_URL` should point to your deployed server (without trailing slash)
- Changes to environment variables require a rebuild/redeploy

### Testing Your Deployment

1. Visit your deployed URL
2. Try sending a message in the chat
3. Check browser console for any errors
4. Verify the API calls are going to your production server

### Troubleshooting

**CORS Errors:**
- Ensure your server has CORS enabled (already configured in server code)
- Check that `VITE_API_URL` is set correctly

**Build Failures:**
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Try building locally: `npm run build`

**API Connection Issues:**
- Verify `VITE_API_URL` environment variable is set in Vercel
- Check that your server is deployed and running
- Test server endpoint directly with curl or Postman

### Environment Variable Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `https://ag-ui-server.vercel.app` |

### Deployment Checklist

- [ ] Server is deployed and working
- [ ] `VITE_API_URL` is set in Vercel environment variables
- [ ] Code is pushed to GitHub
- [ ] Project is imported in Vercel
- [ ] Build completes successfully
- [ ] Site loads without errors
- [ ] Chat functionality works
- [ ] UI components render correctly
