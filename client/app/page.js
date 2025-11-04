"use client";
import {useRef, useEffect, useState} from "react";

export default function Home() {
  const ws = useRef(null);
  const [codeInput, setCodeInput] = useState("");
  const [code, setCode] = useState(null);
  const [sockets, setSockets] = useState(null);

  // Connect to server
  useEffect(() => {
    console.log("new connection")
    // Fire connection
    // ws.current = new WebSocket("ws://localhost:8080");
    ws.current = new WebSocket("wss://buzzers-z6cb.onrender.com");

    // When receive message
    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data);

      // Created a room
      if (data.type === "created") {
        // display code
        setCode(data.code);
        // setSockets(data.sockets);
        console.log(data.sockets)
      }
      // Joined a room
      if (data.type === "joined") {
        setCode(data.code);
        console.log(data.sockets)
      }
      // Errors
      if (data.type === "error") {
        console.log(data.message);
      }
    }

    return () => ws.current.close();    
  }, [])

  // Signal server to create new room
  const createRoom = () => {
    console.log("create a room");
    ws.current.send(JSON.stringify({type:"create"}));
  }

  // Join an existing room
  const joinRoom = () => {
    console.log(`join room ${codeInput}`);
    ws.current.send(JSON.stringify({type:"join", code:codeInput}));
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {code && 
        <div>hiii
          <p>{code}</p>
          <p>this{sockets}</p>
        </div>
      }
      {!code &&
        <>
          <p>{codeInput}</p>
          <button onClick={createRoom}>Create Session</button>
          <input className="bg-white text-blue-600" onChange={(e) => {setCodeInput(e.target.value)}}></input>
          <button onClick={joinRoom}>Join Room</button>
        </>
      }
    </div>
  );
}
