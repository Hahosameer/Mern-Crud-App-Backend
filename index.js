import express from "express";
import mongoose from "mongoose";
import connectDB from "./db.js"; // 👈 FIX
import bookRouter from "./routes/book.route.js";
import cors from "cors";
const app = express();

app.use(express.json())
app.use(cors() )
// db connection
connectDB(); // ✔️ now this works



app.get("/", (req, res) => {
    res.send("API running");
});

app.use("/book" , bookRouter);

app.listen(5000, () => {
    console.log("server running on port 5000");
});