# FFC Cafe — Smart QR Ordering System

A full-stack cafe ordering app where customers scan a table QR, browse the menu, and place orders straight to the kitchen. Comes with an admin dashboard for orders, menu management, and table requests.

## Project Structure

```
cafe/
├── backend/      # Node + Express + TypeScript + Sequelize + Neon Postgres
├── frontend/     # React + TS + Tailwind (customer site)
└── admin/        # React + TS + Tailwind (admin dashboard)
```

## Getting Started

### 1. Backend
```bash
cd backend
npm install
npm run dev
```
Runs on `http://localhost:5000`. Make sure `.env` has your `DB_URL` and `PORT`.

### 2. Frontend (Customer)
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`.

### 3. Admin Dashboard
```bash
cd admin
npm install
npm run dev
```
Runs on `http://localhost:5174`.

## QR Table Routes

Each table has a unique URL — generate QR codes that point to:
- `http://localhost:5173/table/1`
- `http://localhost:5173/table/2`
- `http://localhost:5173/table/3`

The table number is captured automatically and stored with the order.

## API Endpoints

**Menu**
- `GET    /api/menu`
- `GET    /api/menu/:category`
- `POST   /api/menu`
- `PUT    /api/menu/:id`
- `DELETE /api/menu/:id`

**Orders**
- `POST  /api/orders`
- `GET   /api/orders`
- `PATCH /api/orders/:id`

**Table Requests**
- `POST  /api/table-request`
- `GET   /api/table-request`
- `PATCH /api/table-request/:id`

## Notes
- No online payment — cash/card handled in-person.
- Admin polls orders every 10s and requests every 8s for near-realtime updates.
- Database tables are auto-created on first run via `sequelize.sync({ alter: true })`.
