const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// File to store location data
const DATA_FILE = path.join(__dirname, "locations.json");

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// API endpoint to receive location data
app.post("/api/location", (req, res) => {
  try {
    const locationData = {
      ...req.body,
      id: Date.now().toString(),
      ip: req.ip,
      receivedAt: new Date().toISOString(),
    };

    // Read existing data
    let locations = [];
    try {
      const data = fs.readFileSync(DATA_FILE, "utf8");
      locations = JSON.parse(data);
    } catch (err) {
      console.log("Creating new data file");
    }

    // Add new location
    locations.push(locationData);

    // Save to file
    fs.writeFileSync(DATA_FILE, JSON.stringify(locations, null, 2));

    console.log(
      `New location tracked: ${locationData.latitude}, ${locationData.longitude}`
    );

    res.json({
      success: true,
      message: "Location saved successfully",
      id: locationData.id,
    });
  } catch (error) {
    console.error("Error saving location:", error);
    res.status(500).json({
      success: false,
      message: "Error saving location",
    });
  }
});

// API endpoint to get all locations (for admin dashboard)
app.get("/api/locations", (req, res) => {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    const locations = JSON.parse(data);
    res.json(locations);
  } catch (error) {
    console.error("Error reading locations:", error);
    res.json([]);
  }
});

// API endpoint to delete a location
app.delete("/api/location/:id", (req, res) => {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    let locations = JSON.parse(data);

    locations = locations.filter((loc) => loc.id !== req.params.id);

    fs.writeFileSync(DATA_FILE, JSON.stringify(locations, null, 2));

    res.json({ success: true, message: "Location deleted" });
  } catch (error) {
    console.error("Error deleting location:", error);
    res
      .status(500)
      .json({ success: false, message: "Error deleting location" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`
    ╔════════════════════════════════════════╗
    ║   📍 Location Tracker Server Running   ║
    ╠════════════════════════════════════════╣
    ║                                        ║
    ║  Share this link:                      ║
    ║  👉 http://localhost:${PORT}           ║
    ║                                        ║
    ║  Admin Dashboard:                      ║
    ║  👉 http://localhost:${PORT}/admin.html║
    ║                                        ║
    ╚════════════════════════════════════════╝
    `);
});
