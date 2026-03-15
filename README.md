# MoodTune: AI-Powered Mood-Based Music Discovery 🎧🧠

**MoodTune** is an intelligent **mood-driven music recommendation web app** that converts your emotions into a curated playlist. Instead of relying on static “happy/sad” categories, MoodTune analyzes natural language input, detects emotional patterns, and generates a **10-song personalized listening experience** using AI-based sentiment analysis.

Built with the **MERN ecosystem**, the application combines a modern animated UI with a smart backend engine that dynamically maps emotions to music characteristics.

---

![MoodTune Interface](https://via.placeholder.com/1000x500.png?text=MoodTune+UI+Screenshot)

---

# ✨ Features

### 🧠 AI Mood Detection

Describe your mood naturally — for example:

* *“Late night coding and feeling motivated”*
* *“Chilling with coffee on a rainy morning”*

MoodTune processes your text using **sentiment analysis** and extracts emotional signals to determine the ideal musical vibe.

---

### 🎼 Intelligent Playlist Generation

The backend converts detected moods into **audio characteristics**, including:

* energy
* valence (positivity)
* tempo
* genre hints

It then generates a **10-song curated playlist** tailored to your emotional state.

---

### 🎧 Spotify API Integration

MoodTune connects with the **Spotify Developer API** to fetch:

* real tracks
* high-quality recommendations
* deep links that open directly in Spotify

This ensures every playlist contains **real, playable songs**.

---

### 🛡 Reliable Fallback System

If Spotify credentials are missing or the API fails, MoodTune automatically switches to a **local curated song pool** containing English and Hindi tracks.

This guarantees:

* no broken experience
* instant recommendations even offline

---

### 🎨 Modern Animated UI

The frontend focuses on a **premium interactive experience**, including:

* glassmorphism panels
* smooth Framer Motion animations
* animated gradients
* dynamic color themes based on mood
* responsive layout for all screen sizes

The goal is to make music discovery feel **immersive rather than mechanical**.

---

### 🕰 Mood History (Temporal Log)

Every generated playlist is saved to a database so users can:

* revisit previous moods
* replay past playlists
* track emotional listening patterns

---

# 🧱 Tech Stack

## Frontend

* React (Vite)
* React Router
* Framer Motion
* Lucide React Icons
* CSS with custom variables and gradient effects

## Backend

* Node.js
* Express.js
* MongoDB with Mongoose
* Sentiment (NLP mood detection)
* Axios (API communication)

---

# 🚀 Installation & Setup

Follow these steps to run the project locally.

---

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/Stympndey/MoodMusic.git
cd MoodMusic
```

---

# Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
```

Start the backend server:

```bash
npm run dev
```

---

# Frontend Setup

Open another terminal window.

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend server:

```bash
npm run dev
```

The application will run at:

```
http://localhost:5173
```

---

# 📸 Screenshots

Add real screenshots of the application UI.

Example sections:

* **Mood Input Interface**
* **Generated Playlist**
* **Song Cards**
* **Mood History Dashboard**

---

# ⚙️ How MoodTune Works

### Step 1 — Mood Input

The user types their thoughts or emotional state.

Example:

```
“Feeling calm and reflective after a long day”
```

---

### Step 2 — Sentiment Analysis

The backend uses the **Sentiment NLP library** to calculate a mood score and extract emotional signals.

---

### Step 3 — Mood Mapping

The mood score is mapped to Spotify audio parameters such as:

* `target_valence`
* `target_energy`
* `target_tempo`

---

### Step 4 — Song Retrieval

The system requests recommended tracks from Spotify using these parameters.

If the API fails, the fallback music pool activates.

---

### Step 5 — Interactive Rendering

The React frontend displays:

* animated song cards
* Spotify links
* dynamically changing UI colors based on mood

---

# 📁 Project Structure

```
MoodMusic
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── utils
│   └── server.js
│
├── frontend
│   ├── components
│   ├── pages
│   ├── hooks
│   ├── assets
│   └── App.jsx
│
└── README.md
```

---

# 🌱 Future Improvements

Potential features for future versions:

* AI emotion detection using LLMs
* user authentication
* real Spotify playlist creation
* listening analytics
* mood charts & statistics
* collaborative playlists
* music taste learning system

---

# 🤝 Contributing

Contributions are welcome.

You can help by:

* reporting bugs
* suggesting new features
* improving UI/UX
* optimizing the recommendation algorithm

Fork the repository and create a pull request.
