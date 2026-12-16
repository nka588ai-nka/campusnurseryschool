# GoDaddy Cloud Server (Ubuntu + Node.js + Nginx + PM2) Setup Guide

## 1. Persistent Directories (Outside Git Repo)
Keep uploaded photos and database files outside `/var/www/campusnurseryschool` (or ignored from Git) so auto-deployments never overwrite your uploads:

```bash
sudo mkdir -p /var/www/uploads /var/www/campusnurseryschool-data
sudo chown -R $USER:$USER /var/www/uploads /var/www/campusnurseryschool-data
```

## 2. Clone Repository & Configure `.env`
```bash
sudo mkdir -p /var/www/campusnurseryschool
sudo chown -R $USER:$USER /var/www/campusnurseryschool
cd /var/www/campusnurseryschool
git clone https://github.com/<your-username>/<your-repo>.git .
cp .env.example .env
nano .env
```

Recommended production values in `/var/www/campusnurseryschool/.env`:
```env
PORT=3000
NODE_ENV=production
TZ=Asia/Kolkata
APP_URL=https://campusnurseryschool.org
GEMINI_API_KEY=your_gemini_api_key_if_needed
UPLOAD_DIR=/var/www/uploads
DB_CLIENT=sqlite
SQLITE_PATH=/var/www/campusnurseryschool-data/campus_school.db
ADMIN_PASSWORD=choose-a-strong-admin-password
ADMISSION_PORTAL_URL=https://www.campusnurseryschool.org/cns/
EXAM_PORTAL_URL=https://your-exam-app-url-if-hosted
PORTAL_AUTH_WEBHOOK_URL=
PORTAL_SSO_SECRET=
```

Initialize schema manually if desired (the server also runs `CREATE TABLE IF NOT EXISTS` automatically on startup):
```bash
sqlite3 /var/www/campusnurseryschool-data/campus_school.db < schema.sql
```

## 3. Build & Start with PM2 (Node.js 22+)
```bash
npm install
npm run build
pm2 start "npm start" --name campusnurseryschool
pm2 save
pm2 startup
```

## 4. Configure Nginx
Copy `deploy/nginx.conf` to `/etc/nginx/sites-available/campusnurseryschool`:
```bash
sudo cp /var/www/campusnurseryschool/deploy/nginx.conf /etc/nginx/sites-available/campusnurseryschool
sudo ln -s /etc/nginx/sites-available/campusnurseryschool /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 5. GitHub Actions Secrets
In your GitHub repository **Settings → Secrets and variables → Actions**, add:
- `SERVER_HOST`: Your GoDaddy Ubuntu server IP or domain
- `SERVER_USER`: SSH username (e.g., `ubuntu` or your server user)
- `SERVER_PASSWORD`: SSH password

Pushing to `main` from Google AI Studio / GitHub will automatically run `.github/workflows/deploy.yml`, rebuild the frontend, and restart PM2 without touching `/var/www/uploads`.
