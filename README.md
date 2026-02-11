# 📝 Task Tracker – React + TypeScript + Redux Toolkit

A modern **Task Tracker application** built with **React, TypeScript, Redux Toolkit, and Vite**, focused on clean UI, scalable state management, and an excellent user experience.

This project demonstrates real-world frontend practices such as global state handling, drag-and-drop interactions, undo/redo history, persistent storage, and responsive design.

---

## 🚀 Features

### Core Functionality

* Create, edit, and delete tasks
* Mark tasks as **Completed** or **Pending**
* Filter tasks by status:

  * All
  * Completed
  * Pending
* Real-time task search
* Task categories (e.g. Work, General)
* Priority levels:

  * High
  * Medium
  * Low
* Persistent storage using **localStorage**

---

### Advanced & Bonus Features

* Drag & drop task reordering (`@dnd-kit`)
* Undo / Redo support for task actions
* Task statistics dashboard
* Color-coded priority and status indicators
* Export tasks as **JSON** or **CSV**
* Toast notifications for user feedback
* Fully responsive, mobile-first UI
* Modern dark theme with polished UX

---

## 🛠 Tech Stack

### Frontend

* **React 19**
* **TypeScript**
* **Tailwind CSS v4**
* **Lucide React Icons**

### State Management

* **Redux Toolkit**
* **React Redux**

### Libraries & Tools

* `@dnd-kit` – Drag and drop support
* `react-hot-toast` – Notifications
* **Vite** – Fast dev server & build tool
* **ESLint** – Code quality & consistency

---

## 📂 Project Structure

```
src/
├── components/
│   ├── Navbar/
│   ├── Task/
│   │   ├── TaskForm.tsx
│   │   ├── TaskItem.tsx
│   │   └── TaskList.tsx
│   ├── TopPanel.tsx
│   └── ui/
├── hooks/
│   ├── useDebounce.ts
│   └── useUndoRedo.ts
├── store/
│   ├── index.ts
│   ├── taskSlice.ts
│   └── hooks.ts
├── types/
│   └── taskTypes.ts
├── utils/
│   └── exportTasks.ts
├── App.tsx
└── main.tsx
```

---

## ⚙️ Getting Started

### Prerequisites

* Node.js (v18+ recommended)
* npm or yarn

---

### Installation

```bash
git clone <repository-url>
cd task-tracker-redux
npm install
```

---

### Run Development Server

```bash
npm run dev
```

---

### Build for Production

```bash
npm run build
```

---

### Preview Production Build

```bash
npm run preview
```

---

## 🧠 State Management Approach

* Centralized global state using **Redux Toolkit**
* Clean slice-based architecture
* Immutable updates handled internally by Redux Toolkit
* Undo/Redo implemented via state history tracking
* Optimized rendering using selectors

---

## 🎨 UI & UX Highlights

* Dashboard with task statistics
* Priority badges and visual indicators
* Smooth drag animations
* Accessible interactions and keyboard-friendly design
* Empty state handling for better UX

---

## 📤 Export Functionality

Tasks can be exported as:

* **JSON** – for backups or re-import
* **CSV** – for spreadsheets or reports

---

## 🧪 Code Quality & Performance

* Modular, reusable components
* Strong typing with TypeScript
* ESLint configured for maintainable code
* Efficient re-renders and memoized logic

---

## 🌐 Deployment

This app can be easily deployed on:

* Netlify
* Vercel
* Cloudflare Pages

---

## 👨‍💻 Author

**Arvind Bhakuni**
Frontend Developer – React & TypeScript

---

## 📜 License

This project is created for learning, assessment, and demonstration purposes.
