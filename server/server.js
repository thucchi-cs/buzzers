// Imports
const http = require("http")
const WebSocket = require("ws")

// Set up server
const server = http.createServer();
const wss = new WebSocket.Server({server});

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
            // Create unique code
            const code = Math.random().toString(36).substring(2, 8).toUpperCase();
            
            // Save new room
            sessions[code] = new Set([socket]);
            socket.code = code;

            // Send confirmation
            socket.send(JSON.stringify({type:"created", code:code, sockets: Array.from(sessions[code])}));
        } 
        // Join room
        else if (type === "join") {
            console.log("Join Room");
            // Add socket to room
            const {code} = data;
            if (sessions[code]) {
                sessions[code].add(socket);
                socket.code = code;
                socket.send(JSON.stringify({type:"joined", code:code, sockets:Array.from(sessions[code])}));
            } 
            // Error if code is invalid
            else {
                socket.send(JSON.stringify({type:"error", message:"Invalid join code"}));
            }
        }

    })

    // When disconnects
    socket.on("close", () => {
        console.log("disconnected");
        if (socket.code) {
            sessions[socket.code]?.delete(socket);
        }
    })
})

// Start server
const PORT = process.env.PORT || 8080;
server.listen(PORT);