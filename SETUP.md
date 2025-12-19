# BISA EKSPOR BATAM - Setup Guide

Panduan lengkap untuk menjalankan aplikasi BISA EKSPOR BATAM dengan sistem CRUD lengkap.

## 📋 Prerequisites

- **Node.js** v18+ dan npm
- **PostgreSQL** v14+ (database server)
- **Git** untuk version control

## 🚀 Quick Start

### 1. Clone & Install Frontend

```bash
# Clone repository
git clone <YOUR_GIT_URL>
cd "BISA EKSPOR BATAM"

# Install frontend dependencies
npm install

# Install axios untuk API calls
npm install axios
```

### 2. Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install backend dependencies
npm install

# Copy environment variables
cp .env.example .env
```

### 3. Configure Database

Edit file `backend/.env` dan sesuaikan dengan kredensial PostgreSQL Anda:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/bisa_ekspor_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"
```

**Ganti:**
- `username` dengan PostgreSQL username Anda
- `password` dengan PostgreSQL password Anda
- `bisa_ekspor_db` dengan nama database yang Anda inginkan

### 4. Initialize Database

```bash
# Masih di folder backend/

# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed database dengan data awal (opsional tapi direkomendasikan)
npm run seed
```

Setelah seed berhasil, Anda akan memiliki:
- ✅ 1 Admin user (email: `admin@bisaekspor.com`, password: `admin123`)
- ✅ 6 Produk ekspor (coconut, coffee, sugar, spices, vanilla, cinnamon)

### 5. Setup Frontend Environment

```bash
# Kembali ke root folder
cd ..

# Copy environment variables
cp .env.example .env
```

Edit `.env` jika perlu (default sudah benar):
```env
VITE_API_URL=http://localhost:5000/api
```

### 6. Run Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend akan berjalan di `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
# Di root folder
npm run dev
```
Frontend akan berjalan di `http://localhost:5173`

## 🎯 Akses Aplikasi

### Public Website
- **URL**: http://localhost:5173
- Halaman publik yang bisa diakses siapa saja
- Form contact akan tersimpan ke database

### Admin Dashboard
- **URL**: http://localhost:5173/admin/login
- **Email**: `admin@bisaekspor.com`
- **Password**: `admin123`

Setelah login, Anda bisa:
- ✅ Manage products (Create, Read, Update, Delete)
- ✅ View & manage contact messages
- ✅ Reorder products
- ✅ Toggle product active/inactive status

## 📁 Struktur Proyek

```
BISA EKSPOR BATAM/
├── backend/                 # Backend API (Node.js + Express)
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   ├── src/
│   │   ├── controllers/    # API controllers
│   │   ├── middleware/     # Auth & error handling
│   │   ├── routes/         # API routes
│   │   ├── server.ts       # Express server
│   │   └── seed.ts         # Database seeder
│   ├── .env                # Backend environment variables
│   └── package.json
│
├── src/                     # Frontend (React + TypeScript)
│   ├── components/         # Reusable components
│   ├── contexts/           # React contexts (Auth)
│   ├── lib/                # API client & utilities
│   ├── pages/              # Page components
│   │   ├── admin/          # Admin pages
│   │   └── ...             # Public pages
│   └── ...
│
├── .env                     # Frontend environment variables
└── package.json
```

## 🔧 Troubleshooting

### Error: "Can't reach database server"

**Solusi:**
1. Pastikan PostgreSQL running: `pg_ctl status` atau cek di Services (Windows)
2. Cek DATABASE_URL di `backend/.env`
3. Pastikan database sudah dibuat: `createdb bisa_ekspor_db`

### Error: "Prisma Client not generated"

**Solusi:**
```bash
cd backend
npm run prisma:generate
```

### Error: "Port 5000 already in use"

**Solusi:**
1. Ubah PORT di `backend/.env` (misal ke 5001)
2. Update VITE_API_URL di `.env` root folder

### Error: "Cannot find module 'axios'"

**Solusi:**
```bash
# Di root folder
npm install axios
```

### Frontend tidak bisa connect ke backend

**Solusi:**
1. Pastikan backend running di terminal terpisah
2. Cek VITE_API_URL di `.env` sesuai dengan PORT backend
3. Restart frontend dev server setelah ubah .env

## 🗄️ Database Management

### Prisma Studio (Database GUI)
```bash
cd backend
npm run prisma:studio
```
Buka http://localhost:5555 untuk GUI database

### Reset Database (WARNING: Hapus semua data!)
```bash
cd backend
npx prisma migrate reset
npm run seed  # Seed ulang data awal
```

### Backup Database
```bash
pg_dump -U username bisa_ekspor_db > backup.sql
```

### Restore Database
```bash
psql -U username bisa_ekspor_db < backup.sql
```

## 📝 API Endpoints

### Public Endpoints
- `POST /api/contact` - Submit contact form
- `GET /api/products?active=true` - Get active products

### Protected Endpoints (Requires JWT Token)
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/contact` - Get all messages
- `PATCH /api/contact/:id/status` - Update message status

## 🔐 Security Notes

**PENTING untuk Production:**
1. Ganti `JWT_SECRET` di `.env` dengan string random yang kuat
2. Ganti password admin default
3. Setup HTTPS/SSL
4. Enable CORS hanya untuk domain yang dipercaya
5. Setup rate limiting
6. Gunakan environment variables yang aman

## 📚 Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite (build tool)
- TailwindCSS + shadcn/ui
- React Router v6
- TanStack Query (data fetching)
- Axios (HTTP client)
- i18next (multi-language)

**Backend:**
- Node.js + Express
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication
- bcryptjs (password hashing)

## 🆘 Need Help?

Jika mengalami masalah:
1. Cek log di terminal backend dan frontend
2. Buka browser console (F12) untuk error frontend
3. Pastikan semua dependencies terinstall
4. Cek dokumentasi di `backend/README.md`

## 🎉 Selamat!

Sistem CRUD lengkap sudah siap digunakan! Anda sekarang memiliki:
- ✅ Backend API dengan authentication
- ✅ Database PostgreSQL dengan Prisma ORM
- ✅ Frontend React dengan admin dashboard
- ✅ CRUD operations untuk Products dan Contact Messages
- ✅ Multi-language support (5 bahasa)
