# 🛡️ CyberWatch — Real-Time Network Threat Dashboard

A full-stack **MERN** application that simulates and monitors network threat events in real time.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Chart.js, Socket.IO Client |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Real-Time | Socket.IO |

---

## Project Structure

```
CyberWatch/
├── backend/
│   ├── controllers/
│   │   ├── simulatorController.js   # Generates fake threat events
│   │   ├── threatController.js      # CRUD for threats
│   │   └── statsController.js       # Aggregated stats
│   ├── models/
│   │   └── Threat.js                # MongoDB schema
│   ├── routes/
│   │   ├── threatRoutes.js
│   │   └── statsRoutes.js
│   ├── scripts/
│   │   └── seedThreats.js           # Seed 100 sample threats
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Charts.js            # Doughnut, Bar, Line charts
    │   │   ├── LiveFeed.js          # Real-time socket threat feed
    │   │   ├── StatsCards.js        # Summary stat cards
    │   │   ├── SeverityBadge.js     # Color-coded severity label
    │   │   └── ThreatTable.js       # Filterable threat log table
    │   ├── hooks/
    │   │   └── useSocket.js         # Socket.IO hook
    │   ├── utils/
    │   │   └── api.js               # Axios API calls
    │   ├── App.js
    │   └── index.js
    └── package.json
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local) or MongoDB Atlas account

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/CyberWatch.git
cd CyberWatch
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set your MONGO_URI
npm run seed    # Optional: seed 100 sample threats
npm run dev     # Starts on http://localhost:5000
```

### 3. Setup Frontend

```bash
cd frontend
npm install
npm start       # Starts on http://localhost:3000
```

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/threats` | Get all threats (supports filters) |
| GET | `/api/threats/:id` | Get single threat |
| PATCH | `/api/threats/:id/status` | Update threat status |
| DELETE | `/api/threats/:id` | Delete a threat |
| GET | `/api/stats` | Get aggregated stats |

### Query params for GET /api/threats:
- `severity` — Low / Medium / High / Critical
- `type` — DDoS / XSS / etc.
- `status` — Active / Blocked / Investigating / Resolved
- `limit` — number of results (default: 50)
- `page` — pagination

---

## Features

- ⚡ **Real-time threat streaming** via Socket.IO (new event every 3s)
- 📊 **Severity doughnut chart**, **type bar chart**, **24h heatmap**
- 🗂 **Filterable threat log** with inline status management
- 🌐 **REST API** with full CRUD
- 🌱 **Seed script** to pre-populate the database

---

## Deployment

- **Backend**: Deploy to Render / Railway / Heroku — set `MONGO_URI` in env vars
- **Frontend**: Deploy to Vercel / Netlify — set proxy or update API base URL

---

*Built by Vetsa Sai Ganesh*
