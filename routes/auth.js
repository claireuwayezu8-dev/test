import express from "express";
import { register, login } from "../controllers/authController.js";

const routes = express.Router();

// Register user
routes.post("/register", register);

// Login user
routes.post("/login", login);

export default routes;
