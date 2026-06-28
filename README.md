# ⚛️ React Router Multi Page App

A simple React project to learn **React Router, Nested Routes, Layout system, and Dynamic Routing**.

---

## 🚀 Features

- Multi-page routing (Home, About, Contact)
- Layout system with shared Navbar
- Nested Routes using `Outlet`
- Dynamic routing using `useParams`
- User detail page with ID

---

## 🧠 Key Concept

### Layout + Outlet

- `Layout` contains common UI (Navbar)
- `Outlet` renders child pages inside Layout
Layout
├── Navbar
└── Outlet → (Home / About / Contact / User)

---

## 🌐 Routes

- `/` → Home  
- `/about` → About  
- `/contact` → Contact  
- `/user/:id` → User Details  

---

## 🛠️ Tech Stack

- React.js
- React Router DOM
- Vite

---

## 🚀 Run Project

```bash
npm install
npm run dev
👩‍💻 Author

Warda