import { io } from "../server.js";

export const sendNotification = (message) => {
  io.emit("notification", message);
};