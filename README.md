# Next Auth Template

A starter template for Next.js + TypeScript authentication using Prisma, JWT, and bcrypt.  
Provides basic email/password registration, login, protected routes, and cookie-based sessions.

---

## 🚀 Features

- User registration and login
- JWT-based authentication
- HttpOnly cookie for session storage
- Protected `/profile` page
- Built with:
  - Next.js (Pages Router)
  - TypeScript
  - Prisma + SQLite
  - bcryptjs
  - jsonwebtoken
  - cookie

---

## 🛠 Installation

```bash
# Clone the repo
git clone https://github.com/your-username/next-auth-template.git
cd next-auth-template

# Install dependencies
npm install

# Generate Prisma client and apply migrations
npx prisma generate
npx prisma migrate dev --name init

# Start development server
npm run dev
```

## ⚙ Environment Variables
Create a .env file at the project root:
```bash
DATABASE_URL="file:./dev.db"
JWT_SECRET="your_random_secret_here"
NODE_ENV="development"
```
Replace your_random_secret_here with a strong secret.

## 🕹 Usage

- Visit http://localhost:3000/register to create a new user.

- Login via /login.

- Access the protected /profile page.

- Logout to clear your session.

## API endpoints:

- POST /api/auth/register

- POST /api/auth/login

- GET /api/auth/me

- POST /api/auth/logout
