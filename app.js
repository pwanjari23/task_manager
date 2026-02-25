const express = require("express");
const app = express();
app.use(express.json());

const authMiddleware = require("./src/middleware/authMiddleware");
const userRoutes = require("./src/routes/userRoutes");
const taskRoutes = require("./src/routes/taskRoutes");

app.use("/api/users", userRoutes);
app.use("/api/tasks", authMiddleware, taskRoutes);

module.exports = app;
