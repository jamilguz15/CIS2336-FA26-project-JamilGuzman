// start your backend for the project with this file
const path = require("path");
const express = require("express");
const roomBooking = require("./bookings");

const app = express();
app.use("/static", express.static(path.join(__dirname, "../frontend")));

roomBooking(app);

let port = 3000;
app.listen(port, () => {
   console.log(`Server is running on http://localhost:${port}`);
});