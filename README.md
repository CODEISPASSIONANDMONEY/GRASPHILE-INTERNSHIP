# 📍 Location Tracker Web App

A simple, easy-to-use web application that tracks user location with their explicit consent. Perfect for sharing a link and collecting location data with permission.

## ✨ Features

- **Consent-Based Tracking**: Users must explicitly click to share their location
- **Real-time Location Capture**: Uses HTML5 Geolocation API for accurate positioning
- **Admin Dashboard**: View all tracked locations on an interactive map
- **User-Friendly Interface**: Clean, modern design that's easy to use
- **Detailed Information**: Captures coordinates, accuracy, timestamp, device info, and IP
- **Google Maps Integration**: Direct links to view locations on Google Maps
- **Auto-Refresh**: Dashboard updates automatically every 30 seconds

## 🚀 Quick Start

### Prerequisites

- Node.js installed on your computer ([Download here](https://nodejs.org/))

### Installation

1. **Install Dependencies**

   ```powershell
   npm install
   ```

2. **Start the Server**

   ```powershell
   npm start
   ```

3. **Access the Application**
   - **Tracking Link**: http://localhost:3000
   - **Admin Dashboard**: http://localhost:3000/admin.html

## 📖 How to Use

### For Link Owners (You)

1. Start the server with `npm start`
2. Share the tracking link: `http://localhost:3000`
3. Open the admin dashboard: `http://localhost:3000/admin.html`
4. View all tracked locations on the map and in the list

### For Link Recipients (Users)

1. Click on the shared link
2. Read the consent message
3. Click "Share My Location" button
4. Allow location access when prompted by browser
5. Their location will be recorded and displayed

## 🌐 Making It Accessible Online

To share the link with people outside your local network:

### Option 1: Use Ngrok (Easiest)

1. Download [Ngrok](https://ngrok.com/)
2. Run: `ngrok http 3000`
3. Share the provided HTTPS URL

### Option 2: Deploy to Cloud

- Deploy to Heroku, Vercel, or any Node.js hosting service
- Update the port configuration as needed

## 📁 File Structure

```
LOCATION TRACKER/
├── index.html          # Main tracking page
├── admin.html          # Admin dashboard
├── style.css           # Styling for both pages
├── server.js           # Node.js backend server
├── package.json        # Project dependencies
├── locations.json      # Stored location data (auto-generated)
└── README.md           # This file
```

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express.js
- **Mapping**: Leaflet.js with OpenStreetMap
- **Geolocation**: HTML5 Geolocation API

## 🔒 Privacy & Security Notes

- Location data is stored locally in `locations.json`
- Users must explicitly consent before sharing location
- Consider adding authentication to the admin dashboard for production use
- For production, use HTTPS to ensure secure data transmission
- Clear location data regularly if needed

## 📊 Admin Dashboard Features

- **Interactive Map**: See all locations plotted on OpenStreetMap
- **Statistics**: View total locations and latest update time
- **Detailed List**: Complete information for each tracked location
- **Delete Function**: Remove specific location entries
- **Auto-Refresh**: Updates every 30 seconds automatically
- **Google Maps Link**: Click to view exact location on Google Maps

## 🔧 Customization

### Change Server Port

Edit `server.js`:

```javascript
const PORT = 3000; // Change to your preferred port
```

### Modify Auto-Refresh Interval

Edit `admin.html` (bottom of file):

```javascript
setInterval(loadLocations, 30000); // Change 30000 (30 seconds) to your preference
```

## 🐛 Troubleshooting

**Location not working?**

- Make sure you're using HTTPS or localhost (browsers require secure context)
- Check if location services are enabled on the device
- Ensure browser permissions are granted

**Can't access from other devices?**

- Use Ngrok or similar tunneling service
- Make sure firewall allows incoming connections
- Deploy to a cloud service for internet access

## 📝 License

Free to use for personal and commercial projects.

## 🤝 Support

If you encounter any issues or have questions, feel free to open an issue or contact support.

---

**Happy Tracking! 📍**
