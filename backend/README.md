# BISA EKSPOR BATAM - Backend API

Backend API untuk sistem manajemen BISA EKSPOR BATAM dengan fitur CRUD lengkap.

## 🚀 Teknologi

- **Node.js** + **Express** + **TypeScript**
- **PostgreSQL** database
- **Prisma ORM** untuk database management
- **JWT** untuk authentication
- **bcryptjs** untuk password hashing

## 📦 Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Setup Database

Pastikan PostgreSQL sudah terinstall dan running.

```bash
# Copy environment variables
cp .env.example .env

# Edit .env dan sesuaikan DATABASE_URL dengan kredensial PostgreSQL Anda
# DATABASE_URL="postgresql://username:password@localhost:5432/bisa_ekspor_db?schema=public"
```

### 3. Generate Prisma Client & Run Migrations

```bash
npm run prisma:generate
npm run prisma:migrate
```

### 4. Seed Database (Optional)

Menambahkan data awal (admin user + 6 produk):

```bash
npm run seed
```

**Default Admin Credentials:**
- Email: `admin@bisaekspor.com`
- Password: `admin123`

### 5. Run Development Server

```bash
npm run dev
```

Server akan berjalan di `http://localhost:5000`

## 📚 API Endpoints

### Authentication

- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile (protected)

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (protected)
- `PUT /api/products/:id` - Update product (protected)
- `DELETE /api/products/:id` - Delete product (protected)
- `PATCH /api/products/reorder` - Reorder products (protected)

### Contact Messages

- `POST /api/contact` - Submit contact message (public)
- `GET /api/contact` - Get all messages (protected)
- `GET /api/contact/:id` - Get message by ID (protected)
- `PATCH /api/contact/:id/status` - Update message status (protected)
- `DELETE /api/contact/:id` - Delete message (protected)

## 🗄️ Database Schema

### Users
- id, email, password, name, role, timestamps

### Products
- id, key, names (5 languages), descriptions (5 languages)
- types, packaging, market, image, isActive, order, timestamps

### ContactMessages
- id, name, email, company, subject, message
- status (NEW/READ/REPLIED/ARCHIVED), notes, timestamps

## 🔐 Authentication

API menggunakan JWT tokens. Untuk endpoint yang protected:

```
Authorization: Bearer <your-jwt-token>
```

## 🛠️ Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run prisma:studio # Open Prisma Studio (database GUI)
npm run seed         # Seed database with initial data
```

## 📝 Environment Variables

```env
DATABASE_URL="postgresql://..."
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"
```

## 🔄 Database Migrations

Jika ada perubahan schema:

```bash
# Create migration
npx prisma migrate dev --name your_migration_name

# Apply migrations
npm run prisma:migrate

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

## 🐛 Troubleshooting

**Error: Can't reach database server**
- Pastikan PostgreSQL running
- Cek DATABASE_URL di .env

**Error: Prisma Client not generated**
```bash
npm run prisma:generate
```

**Port already in use**
- Ubah PORT di .env file
