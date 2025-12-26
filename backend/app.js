import express from "express";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();
const PORT = 5000; // You can use 3000 or 5000

// Middleware to let Express understand JSON
app.use(express.json());

// Tell the app to use our routes starting with /api
app.use("/api", taskRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}/api/welcome`);
});
