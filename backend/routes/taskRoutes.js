import express from "express";
// We import the functions we just made in the controller
import {
  getWelcome,
  getTime,
  postTask,
} from "../controllers/taskController.js";

const router = express.Router();

// Define which URL triggers which function
router.get("/welcome", getWelcome);
router.get("/time", getTime);
router.post("/submit", postTask);

export default router;
