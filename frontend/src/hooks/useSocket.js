import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5000";

export const useSocket = () => {
  const [threats, setThreats] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = io(SOCKET_URL);

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    socket.on("newThreat", (threat) => {
      setThreats((prev) => [threat, ...prev].slice(0, 100));
    });

    return () => socket.disconnect();
  }, []);

  return { threats, connected };
};
