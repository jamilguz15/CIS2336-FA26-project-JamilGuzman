// start your backend for the project with this file
const path = require("path");
const express = require("express");

const app = express();
app.use("/static", express.static(path.join(__dirname, "../frontend")));

const rooms = [
    {
        id: "room-1", name: "Study Room 1", capacity: 1,
    },
    {
        id: "room-2", name: "Study Room 2", capacity: 1,
    },
    {
        id: "room-3", name: "Study Room 3", capacity: 1,
    },
    {
        id: "room-4", name: "Group Room 1", capacity: 4,
    },
    {
        id: "room-5", name: "Group Room 2", capacity: 4,
    },
    {
        id: "room-6", name: "Group Room 3", capacity: 4,
    }
]

const timeSlots = [
    "09:00 - 12:00",
    "12:00 - 3:00",
    "3:00 - 6:00",
    "6:00 - 9:00",
]

let port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});