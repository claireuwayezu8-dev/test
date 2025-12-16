import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import bodyParser from "body-parser";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

import { pool } from "./config/db.js";

import userRoutes from "./routes/auth.js";
import productsRoutes from "./routes/product.js";
app.get("/", function (req, res) {
  res.status(200).json({ status: true, message: "Welcome to claire's api" });
});

app.use("/api/auth", userRoutes);
app.use("/api/products", productsRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
