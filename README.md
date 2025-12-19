# BISA EKSPOR BATAM

Website company profile dan sistem manajemen untuk perusahaan trading ekspor-impor dengan **sistem CRUD lengkap**.

## 🌟 Features

### Public Website
- ✅ Multi-language support (English, Indonesian, Arabic, Japanese, Chinese)
- ✅ Company profile & business information
- ✅ Product catalog (12 agricultural products)
- ✅ Contact form dengan database integration
- ✅ Responsive design dengan TailwindCSS
- ✅ WhatsApp integration untuk quick response

### Admin Dashboard
- ✅ **Authentication System** (JWT-based)
- ✅ **Product Management** (Full CRUD)
  - Create, Read, Update, Delete products
  - Multi-language product data (5 languages)
  - Toggle active/inactive status
  - Reorder products
- ✅ **Contact Message Management**
  - View all contact submissions
  - Update message status (NEW/READ/REPLIED/ARCHIVED)
  - Add internal notes
  - Delete messages
- ✅ **Dashboard Statistics**
  - Total products count
  - New messages count
  - Active products count

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm or yarn
- (Database: SQLite - included, no separate installation needed)

### Installation

**1. Install Frontend Dependencies**
```bash
npm install
```

**2. Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env jika perlu (SQLite sudah dikonfigurasi secara default)
```

**3. Initialize Database**
```bash
cd backend
npx prisma migrate dev --name init_sqlite
npm run seed  # Seed data awal (admin user + 12 products)
```

**4. Run Development Servers**

Terminal 1 (Backend):
```bash
cd backend
npm run dev  # Runs on http://localhost:5000
```

Terminal 2 (Frontend):
```bash
npm run dev  # Runs on http://localhost:5173
```

### Default Admin Credentials
- **Email**: `admin@bisaekspor.com`
- **Password**: `admin123`
- **Admin URL**: http://localhost:5173/admin/login

📖 **Lihat [SETUP.md](./SETUP.md) untuk panduan lengkap!**

## 📁 Project Structure

```
BISA EKSPOR BATAM/
├── backend/              # Backend API (Node.js + Express + TypeScript)
│   ├── prisma/          # Database schema & migrations
│   ├── src/
│   │   ├── controllers/ # Business logic
│   │   ├── middleware/  # Auth & error handling
│   │   ├── routes/      # API endpoints
│   │   └── server.ts    # Express app
│   └── README.md        # Backend documentation
│
├── src/                 # Frontend (React + TypeScript)
│   ├── components/      # Reusable UI components
│   ├── contexts/        # React contexts (Auth)
│   ├── lib/            # API client & utilities
│   ├── pages/          # Page components
│   │   ├── admin/      # Admin dashboard pages
│   │   └── ...         # Public pages
│   └── i18n/           # Multi-language translations
│
└── SETUP.md            # Detailed setup guide
```

## 🛠️ Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite
- TailwindCSS + shadcn/ui
- React Router v6
- TanStack Query
- Axios
- i18next (multi-language)
- Framer Motion (animations)

**Backend:**
- Node.js + Express
- TypeScript
- SQLite (via Prisma ORM)
- Prisma ORM
- JWT Authentication
- bcryptjs
- CORS configured for multiple origins

## 📚 API Documentation

### Public Endpoints
- `GET /api/products?active=true` - Get active products
- `POST /api/contact` - Submit contact message

### Protected Endpoints (Requires JWT)
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `PATCH /api/products/reorder` - Reorder products
- `GET /api/contact` - Get all messages
- `GET /api/contact/:id` - Get message by ID
- `PATCH /api/contact/:id/status` - Update message status
- `DELETE /api/contact/:id` - Delete message

📖 **Lihat [backend/README.md](./backend/README.md) untuk API documentation lengkap!**

## 🗄️ Database Schema

### Users
- Authentication & authorization
- Roles: ADMIN, EDITOR

### Products
- Multi-language fields (EN, ID, AR, JP, ZH)
- Active/inactive status
- Custom ordering
- Image URLs

### ContactMessages
- Customer inquiries
- Status tracking (NEW/READ/REPLIED/ARCHIVED)
- Internal notes

## 🔐 Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected routes (frontend & backend)
- ✅ CORS configuration
- ✅ Input validation
- ✅ SQL injection protection (Prisma ORM)

## 🎯 Development Commands

**Frontend:**
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

**Backend:**
```bash
npm run dev          # Start dev server with hot reload
npm run build        # Compile TypeScript
npm run start        # Start production server
npm run prisma:studio # Open database GUI
npm run seed         # Seed database
```

## 📝 Environment Variables

**Frontend (`.env`):**
```env
VITE_API_URL=http://localhost:5000/api
```

**Backend (`backend/.env`):**
```env
DATABASE_URL="postgresql://user:pass@localhost:5432/bisa_ekspor_db"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"
```

## 🚢 Deployment

### Backend
1. Setup PostgreSQL database
2. Set environment variables
3. Run migrations: `npm run prisma:migrate`
4. Build: `npm run build`
5. Start: `npm run start`

### Frontend
1. Set VITE_API_URL to production API
2. Build: `npm run build`
3. Deploy `dist/` folder to hosting (Vercel, Netlify, etc.)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

Jika mengalami masalah:
1. Baca [SETUP.md](./SETUP.md) untuk troubleshooting
2. Cek [backend/README.md](./backend/README.md) untuk API docs
3. Open an issue di GitHub repository

## 🎉 Acknowledgments

Built with modern web technologies:
- React Team for React
- Vercel for Next.js inspiration
- Prisma Team for amazing ORM
- shadcn for beautiful UI components
