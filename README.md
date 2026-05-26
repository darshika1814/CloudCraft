# CloudCraft

CloudCraft is a responsive full-stack weather web application that provides real-time weather updates for any city using the OpenWeatherMap API. The project uses a secure backend architecture with FastAPI to protect API keys and process weather data.

---

## 🚀 Live Application

- Frontend (Netlify): https://cloudcraftweb.netlify.app
- Backend API (Render): https://cloudcraft.onrender.com

---

## ✨ Features

- Real-time weather data by city name
- Temperature and feels-like temperature
- Weather condition display
- Humidity information
- Wind speed details
- Pressure and visibility data
- Sunrise and sunset timings
- Responsive UI for mobile and desktop
- Enter key search support
- Secure backend API integration using environment variables

---

## 🛠️ Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- FastAPI
- Python
- Requests Library

### API
- OpenWeatherMap API

### Deployment
- Netlify (Frontend)
- Render (Backend)

---

## 📂 Project Structure

```txt
weatherWeb/
│
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── requirements.txt
│   └── .env
│
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/darshika1814/CloudCraft
cd weatherWeb
```

---

### 2️⃣ Backend Setup

Navigate to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create `.env` file:

```env
OPENWEATHER_API_KEY=your_api_key_here
```

Run backend server:

```bash
uvicorn main:app --reload
```

Backend runs on:

```txt
http://127.0.0.1:8000
```

---

### 3️⃣ Frontend Setup

Open `frontend/index.html` using:
- Live Server
OR
- Browser directly

---

## 📡 API Endpoint

### Get Current Weather

```http
GET /weather/{city}
```

Example:

```http
GET /weather/delhi
```

---

## 📸 Weather Information Included

- City Name
- Temperature
- Feels Like Temperature
- Minimum / Maximum Temperature
- Weather Condition
- Humidity
- Pressure
- Wind Speed
- Visibility
- Sunrise & Sunset Time
- Timezone Information

---

## 🔐 Environment Variables

The project uses environment variables to securely store API keys.

Example:

```env
OPENWEATHER_API_KEY=your_api_key_here
```

---

## 🚧 Future Enhancements

- Weather icons and animations
- AQI integration
- 5-day weather forecast
- Current location weather
- Dark mode support
- Search history

---

## 👨‍💻 Author

Developed by Darshika Gupta.