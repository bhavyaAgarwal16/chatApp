import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser"; // cookie-parser : for storing the login , authentication in sessions.
import cors from "cors";   // cors: helps to send the data between different networks.
import bodyParser from "body-parser"; // Ensure body-parser is imported

import path from "path";  // path : it is a library that resolves the path of the directory.
import { connectDB } from "./lib/db.js";     // function jo kisi aur file se import ho raha
import authRoutes from "./routes/auth.route.js";    // function jo kisi aur file se import ho raha
import messageRoutes from "./routes/message.route.js"; // function jo kisi aur file se import ho raha
import { app, server } from "./lib/socket.js"; // function jo kisi aur file se import ho raha

dotenv.config(); // .env file ka config, .env file ko run krne ke liye.

const PORT = process.env.PORT; // 5173
const __dirname = path.resolve(); // resolve the path using .resolve function. it makes the path best reachable so that we can use the direct or shortened path of the file.

// Middleware Configuration
app.use(express.json({ limit: "10mb" })); // Increase JSON payload size limit. it sets the size to fixed storage so that more than that size no text or image can be sent.
app.use(bodyParser.urlencoded({ limit: "10mb", extended: true })); // for form data. similar to the above one but used for the forms only ;
app.use(cookieParser()); // to use cookie parser.
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, // Allow the browser to send and receive cookies(temporary data stored of any website), authorization headers, or other credentials along with requests from the frontend to the backend.
  })
);

app.use("/api/auth", authRoutes); //  to use authRoutes route 
app.use("/api/messages", messageRoutes); // to use messageRoutes route 

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));  

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

server.listen(PORT, () => {
  console.log("server is running on PORT:" + PORT); // if server is running then print this.
  connectDB(); // to connect with database.
});
