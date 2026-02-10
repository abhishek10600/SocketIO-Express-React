import express from "express";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
dotenv.config({
  path: "./.env",
});

const app = express();
const server = http.createServer(app);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: process.env.CORS_ORIGINS,
  }),
);

const PORT = process.env.PORT || 4000;

const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGINS,
  },
});

io.on("connection", (socket) => {
  console.log("Client connected: ", socket.id);
  socket.join("clock-room");

  socket.on("disconnect", (reason) => {
    console.log(reason);
  });
});

setInterval(() => {
  io.to("clock-room").emit("time", new Date());
}, 1000);

app.get("/", (req, res) => {
  res.send("Hello World");
});

server.listen(PORT, (err) => {
  if (err) console.log(err);
  console.log(`Server running on Port ${PORT}`);
});
