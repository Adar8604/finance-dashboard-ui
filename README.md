# 💰 Finance Dashboard UI

A clean, interactive, and frontend-focused finance dashboard built to simulate how users track and understand their financial activity.

This project demonstrates **component-driven architecture, state management, role-based UI behavior, and data visualization** — all without relying on a backend.

---

## 🚀 Live Features

### 📊 Dashboard Overview

* Summary cards for:

  * Total Balance
  * Income
  * Expenses
* **Time-based visualization**

  * Monthly balance trend (income vs expenses vs net)
* **Categorical visualization**

  * Spending breakdown using a color-coded donut chart

---

### 💳 Transactions Section

* View detailed transaction history:

  * Date
  * Amount
  * Category
  * Type (income/expense)
* Features:

  * 🔍 Search (merchant, category, etc.)
  * 🎯 Filters (type, category, month)
  * ↕️ Sorting (date & amount)

---

### 🔐 Role-Based UI (Frontend Simulation)

* **Viewer**

  * Read-only access
* **Admin**

  * Add transactions
  * Edit transactions
  * Delete transactions

Role switching is implemented via UI toggle to simulate RBAC behavior.

---

### 📈 Insights Section

* Highest spending category
* Monthly comparison (growth/decline)
* Spending pattern observations

---

## 🎨 UI/UX Highlights

* Clean and minimal design
* Responsive layout across screen sizes
* Soft card-based UI with consistent spacing
* Color-coded charts for better readability:

  * 🟢 Green → Income
  * 🔴 Red → Expense
  * 🔵 Indigo → Balance
* Custom tooltips for better visibility and UX
* Graceful empty states

---

## ⚡ Enhancements Implemented

* 🌙 Dark mode support
* 💾 Local storage persistence
* 📤 CSV export functionality
* 🎯 Multi-month dataset for meaningful insights
* 🎨 Custom chart styling (no default Recharts look)

---

## 🧠 Key Design Decisions

* **Multi-month data simulation**

  * Ensures meaningful time-series visualization instead of static charts

* **Custom tooltip design**

  * Improves readability over default chart tooltips

* **Decoupled state management**

  * Centralized using Context + Reducer for scalability

* **Component modularity**

  * Each UI section is independently reusable

---

## 🛠 Tech Stack

* **React + TypeScript**
* **Vite**
* **Tailwind CSS**
* **Recharts**
* **Lucide Icons**

---

## 📂 Project Structure

```
src/
├── components/       # UI components (charts, table, forms)
├── context/          # Global state management
├── data/             # Mock transactions
├── utils/            # Financial calculations & helpers
├── App.tsx           # Main layout
```

---

## 🧪 How to Run

```bash
npm install
npm run dev
```

---

## 🏁 Build for Production

```bash
npm run build
npm run preview
```

---

## 📌 Notes

* This is a **frontend-only project**
* All data is mocked and managed locally
* Role-based behavior is simulated via UI

---

## 🎯 What This Project Demonstrates

* Strong understanding of frontend fundamentals
* Ability to design intuitive dashboards
* Practical state management
* Thoughtful UX decisions
* Product-oriented thinking, not just UI implementation

---

## 🙌 Final Thought

This project was built with the goal of simulating a **real-world financial dashboard experience**, focusing on clarity, usability, and meaningful data representation.

---
