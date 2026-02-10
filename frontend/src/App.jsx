import { useEffect, useState } from "react";
import { io } from "socket.io-client";
const App = () => {
  const [time, setTime] = useState("fetching");

  useEffect(() => {
    const socket = io(import.meta.env.VITE_BACKEND_URL);
    socket.on("connect", () => console.log(socket.id));
    socket.on("connect_error", () => {
      setTimeout(() => socket.connect(), 5000);
    });
    socket.on("time", (data) => setTime(data));
    socket.on("disconnect", () => setTime("server disconnected"));
  }, []);

  return <div className="App">{time}</div>;
};
export default App;
