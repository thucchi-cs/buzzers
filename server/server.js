// Imports
const http = require("http")
const WebSocket = require("ws")

// Set up server
const server = http.createServer();
const wss = WebSocket.Server({server});

// Globals
let sessions = {};

// On new connection
wss.on("connection", (socket) => {
    console.log("New connection");

    // When received new message
    socket.on("message", (msg) => {
        const data = JSON.parse(msg);
        const {type} = data;

        // Create new room
        if (type === "create") {
            console.log("New Room");
        } 
        // Join room
        else if (type === "join") {
            console.log("Join Room");
        }

    })
})

// Start server
const PORT = process.env.PORT || 8080;
server.listen(PORT);