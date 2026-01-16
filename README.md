Markdown# Lead Management Dashboard (CRM)

A full-stack CRM application designed with a custom orange gradient theme. This dashboard allows users to manage leads efficiently with server-side pagination, advanced filtering, and real-time analytics.

### 🚀 Live Demo
* **Frontend (Live App):** [https://lead-crm-dashboard.vercel.app/login](https://lead-crm-dashboard.vercel.app/login)
* **Backend API:** [https://lead-crm-dashboard-production.up.railway.app/](https://lead-crm-dashboard-production.up.railway.app/)

> **Demo Credentials:**
> * **Email:** `admin@studentkhabri.com`
> * **Password:** `admin123`

---

## 🛠 Tech Stack

**Frontend:**
* React.js (Vite)
* **Tailwind CSS v4** (Custom Theme Configuration)
* Lucide React (Icons)
* Axios

**Backend:**
* Node.js & Express.js
* **MongoDB Atlas** (Database)
* Mongoose (ODM)

---

## ✨ Key Features

### 1. 📊 Interactive Dashboard
* Visualizes key metrics: Total Leads, Conversion Rate, and Source Distribution.
* Custom UI components: Hero cards with linear gradients (`#FFBC00` to `#FF7800`).
* Pipeline visualization using CSS-based bar charts.

### 2. 👥 Advanced Lead Management
* **Server-Side Pagination:** Efficiently handles large datasets (500+ records).
* **Search & Filter:** Real-time search by name/email and filtering by lead status (New, Closed, etc.).
* **Sorting:** Sort leads by Newest, Oldest, or Alphabetical order.
* **Detailed View:** Dedicated profile view for each lead.

### 3. 📱 Responsive Design
* **Mobile-First:** Fully responsive layout.
* **Smart Navigation:** Custom "Slide-in" sidebar for mobile devices with overlay support.
* **Theme:** Consistent branding with the "Student Khabri" color palette.

### 4. 🔒 Authentication
* Simple Admin Login system.
* Protected Routes (Prevents unauthorized access to the dashboard).

---

## ⚙️ Local Installation Guide

Follow these steps to run the project locally.

### Prerequisites
* Node.js installed
* MongoDB Connection String (Atlas or Local)

### 1. Clone the Repository
```bash
git clone [https://github.com/VikasSpawar/lead-crm-dashboard](https://github.com/VikasSpawar/lead-crm-dashboard)
cd lead-crm-dashboard
2. Backend SetupBashcd server
npm install

# Create a .env file in the server folder
echo "PORT=5000" >> .env
echo "MONGO_URI=your_mongodb_connection_string" >> .env

# Run the Seeder to generate dummy data (Optional)
node seeder.js

# Start the Server
npm run dev
3. Frontend SetupBashcd client
npm install

# Start the Frontend
npm run dev

📡 API Endpoints

Method,Endpoint,Description
GET,/api/leads,"Fetch leads (supports page, limit, search, status, sort)."
GET,/api/leads/:id,Get details of a single lead.
GET,/api/leads/analytics,"Get aggregated stats (Total count, Source breakdown)."
POST,/api/auth/login,Admin authentication.



Developed by Vikas Pawar