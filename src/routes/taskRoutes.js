const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {getAllTasks, createTask, updateTask, deleteTask}=require("../controllers/taskController")

router.get("/getAllTask",authMiddleware, getAllTasks);
router.post("/createTask", authMiddleware, createTask);
router.put("/updateTask", authMiddleware, updateTask);
router.delete("/deleteTask", authMiddleware, deleteTask);

module.exports = router;