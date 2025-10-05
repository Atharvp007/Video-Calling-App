import express from "express";
import {createServer} from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routers/users.route.js";

const app= express();
const server=createServer(app);
const io=connectToSocket(server);

app.set("port", (process.env.PORT || 8000))
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

const start= async()=>{
    const connectionDb= await mongoose.connect("mongodb+srv://atharvp721_db_user:I0NU1T2eahVXClea@cluster0.873kioi.mongodb.net/")
    console.log(`mobgo connected db host: ${connectionDb.connection.host}`)
    server.listen(app.get("port"),()=>{
        console.log("listening on port 8000")
    });
}

start();
