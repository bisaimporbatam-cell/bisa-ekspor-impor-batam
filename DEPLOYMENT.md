# 🚀 Deployment Guide - BISA EKSPOR BATAM

Panduan lengkap untuk deploy aplikasi BISA EKSPOR BATAM ke production.

## 📋 Prerequisites

- Node.js v18 atau lebih tinggi
- npm atau yarn
- Akun hosting untuk backend (VPS, Railway, Render, dll)
- Akun hosting untuk frontend (Vercel, Netlify, dll)
- Domain (opsional)

## 🔧 Persiapan Sebelum Deploy

### 1. Environment Variables

**Backend (.env)**
```env
DATABASE_URL="file:./prod.db"
JWT_SECRET="your-super-secret-jwt-key-CHANGE-THIS"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="production"
FRONTEND_URL="https://your-frontend-domain.com"
```

**Frontend (.env)**
```env
VITE_API_URL=https://your-backend-domain.com/api
```

### 2. Update CORS Configuration

Edit `backend/src/server.ts` untuk menambahkan production domain:

```typescript
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:5173',
    'http://localhost:8080',
    'http://127.0.0.1:8080',
    'https://your-production-domain.com' // Tambahkan domain production
  ],
  credentials: true
}));
```

## 🌐 Deploy Backend

### Option 1: Railway (Recommended)

1. **Buat akun di [Railway.app](https://railway.app)**

2. **Install Railway CLI**
```bash
npm install -g @railway/cli
```

3. **Login dan Deploy**
```bash
cd backend
railway login
railway init
railway up
```

4. **Set Environment Variables di Railway Dashboard**
   - Buka project di Railway dashboard
   - Tambahkan semua environment variables
   - Railway akan auto-restart service

5. **Generate Database**
```bash
railway run npx prisma migrate deploy
railway run npm run seed
```

### Option 2: Render

1. **Buat akun di [Render.com](https://render.com)**

2. **Create New Web Service**
   - Connect GitHub repository
   - Root Directory: `backend`
   - Build Command: `npm install && npx prisma generate && npm run build`
   - Start Command: `npm run start`

3. **Add Environment Variables**
   - Tambahkan semua env variables di Render dashboard

4. **Deploy**
   - Render akan otomatis deploy setiap push ke main branch

### Option 3: VPS (Ubuntu)

1. **Setup Server**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
sudo npm install -g pm2
```

2. **Clone dan Setup**
```bash
git clone your-repo-url
cd BISA-EKSPOR-BATAM/backend
npm install
```

3. **Setup Environment**
```bash
cp .env.example .env
nano .env  # Edit dengan production values
```

4. **Build dan Run Database**
```bash
npx prisma generate
npx prisma migrate deploy
npm run seed
npm run build
```

5. **Start dengan PM2**
```bash
pm2 start dist/server.js --name bisa-ekspor-api
pm2 save
pm2 startup
```

6. **Setup Nginx (Optional)**
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🎨 Deploy Frontend

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
cd BISA-EKSPOR-BATAM
vercel
```

3. **Set Environment Variables**
```bash
vercel env add VITE_API_URL production
# Enter: https://your-backend-domain.com/api
```

4. **Deploy to Production**
```bash
vercel --prod
```

### Option 2: Netlify

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build**
```bash
npm run build
```

3. **Deploy**
```bash
netlify deploy --prod --dir=dist
```

4. **Configure Environment Variables**
   - Buka Netlify dashboard
   - Site settings > Environment variables
   - Add `VITE_API_URL`

### Option 3: Static Hosting (cPanel, etc)

1. **Build Production**
```bash
npm run build
```

2. **Upload**
   - Upload semua file dari folder `dist/` ke public_html
   - Pastikan `.htaccess` untuk SPA routing:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## 🔒 Security Checklist

- [ ] Ganti JWT_SECRET dengan value yang kuat dan unik
- [ ] Update CORS origins dengan domain production
- [ ] Enable HTTPS (SSL Certificate)
- [ ] Set NODE_ENV=production
- [ ] Disable Prisma Studio di production
- [ ] Setup rate limiting untuk API
- [ ] Enable firewall di VPS
- [ ] Regular backup database
- [ ] Monitor error logs

## 📊 Post-Deployment

### 1. Verify Deployment

**Backend Health Check**
```bash
curl https://your-backend-domain.com/api/health
```

**Frontend**
- Buka website di browser
- Test semua halaman
- Test contact form
- Test multi-language
- Test responsive design

### 2. Setup Monitoring

**Backend Monitoring**
```bash
# PM2 monitoring
pm2 monit

# View logs
pm2 logs bisa-ekspor-api
```

**Frontend Monitoring**
- Setup Google Analytics (optional)
- Monitor Vercel/Netlify dashboard
- Check error tracking (Sentry, etc)

### 3. Database Backup

**SQLite Backup Script**
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
cp backend/prisma/prod.db backups/prod_$DATE.db
```

**Cron Job untuk Auto Backup**
```bash
crontab -e
# Add: Daily backup at 2 AM
0 2 * * * /path/to/backup-script.sh
```

## 🔄 Update & Maintenance

### Update Code

```bash
# Pull latest changes
git pull origin main

# Backend
cd backend
npm install
npx prisma migrate deploy
npm run build
pm2 restart bisa-ekspor-api

# Frontend (Vercel auto-deploys on git push)
# Or manual:
cd ..
npm install
vercel --prod
```

### Database Migrations

```bash
cd backend
npx prisma migrate deploy
pm2 restart bisa-ekspor-api
```

## 🆘 Troubleshooting

### Backend tidak bisa diakses
- Check PM2 status: `pm2 status`
- Check logs: `pm2 logs bisa-ekspor-api`
- Check port: `netstat -tulpn | grep 5000`
- Check firewall: `sudo ufw status`

### CORS Error
- Verify FRONTEND_URL di backend .env
- Check CORS configuration di server.ts
- Clear browser cache

### Database Error
- Check DATABASE_URL di .env
- Verify database file exists
- Check file permissions: `ls -la backend/prisma/`
- Run migrations: `npx prisma migrate deploy`

### Frontend tidak load data
- Check VITE_API_URL di .env
- Verify backend is running
- Check browser console for errors
- Test API directly: `curl https://api-url/api/products?active=true`

## 📝 Production URLs

**Backend API**: https://your-backend-domain.com
**Frontend**: https://your-frontend-domain.com
**Admin Panel**: https://your-frontend-domain.com/admin/login

**Default Admin Credentials**:
- Email: admin@bisaekspor.com
- Password: admin123
- ⚠️ **IMPORTANT**: Change password immediately after first login!

## 🎯 Performance Optimization

1. **Enable Gzip Compression** (Nginx)
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript;
```

2. **CDN untuk Static Assets**
   - Upload images ke CDN (Cloudinary, ImageKit, dll)
   - Update image URLs di database

3. **Database Optimization**
   - Regular VACUUM untuk SQLite
   - Consider PostgreSQL untuk high traffic

4. **Caching**
   - Enable browser caching
   - Consider Redis untuk API caching

## 📞 Support

Jika mengalami masalah deployment:
1. Check logs terlebih dahulu
2. Review dokumentasi ini
3. Check GitHub Issues
4. Contact developer

---

**Last Updated**: December 2024
**Version**: 1.0.0
