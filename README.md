#  Real-Time Device Tracker

A real-time location tracking web application built using **Node.js, Express, Socket.IO, and Leaflet**. The application uses the browser's Geolocation API to track a device's current location and displays it on an interactive map. Location updates are transmitted instantly using WebSockets.

##  Features

- Real-time location tracking
- Live location updates without refreshing the page
- Interactive map powered by Leaflet
- OpenStreetMap integration
- Unique markers for connected users
- Automatic marker movement as locations update
- Detects user disconnections
- Responsive full-screen map interface

##  Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| Socket.IO | Real-time communication |
| EJS | Template rendering |
| Leaflet.js | Interactive map |
| OpenStreetMap | Map tiles |
| Geolocation API | Device location access |
| HTML, CSS, JavaScript | Frontend |

##  Project Structure

```text
Real-Time-Device-Tracker/
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│
├── views/
│   └── index.ejs
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

##  Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Real-Time-Device-Tracker.git
```

### 2. Navigate to the project directory

```bash
cd Real-Time-Device-Tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npx nodemon app.js
```

Or run:

```bash
npm start
```

### 5. Open the application

Visit:

http://localhost:3000

Allow location access in your browser to start tracking.

##  How It Works

1. The user opens the application in their browser.
2. The browser's Geolocation API retrieves the device's latitude and longitude after permission is granted.
3. The client sends the location data to the server using Socket.IO.
4. The server broadcasts the location to connected clients.
5. Leaflet displays the location on the map using a marker.
6. As the device moves, the marker updates in real time.
7. When a user disconnects, the server notifies connected clients.

##  Deployment

The application can be deployed using platforms such as:

- Render
- Railway
- Fly.io

Since the project uses Socket.IO, the deployment platform must support persistent WebSocket connections.

##  Future Improvements

- Track multiple devices simultaneously
- Display user-specific markers
- Remove markers when users disconnect
- Add authentication and user profiles
- Save location history in MongoDB
- Add route history and movement analytics
- Create a dashboard for tracking connected devices

##  Disclaimer

This application uses browser-based geolocation and requires explicit user permission to access location data. It is intended for educational and development purposes.

##  Author

**Tanmoy Maity**

GitHub: https://github.com/devtm258

---

⭐ If you find this project interesting, consider giving it a star!
