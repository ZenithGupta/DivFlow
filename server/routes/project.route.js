const router = require("express").Router();
const {
  createTask,
  getProjectTasks,
  updateTask,
  getMyProjects, // Import this
   getProject,
} = require("../controllers/project.controller");
const isAuth = require("../middleware/jwt");

// New route for getting a user's projects
router.get("/my-projects", isAuth, getMyProjects);
router.get("/:projectId", isAuth, getProject);

// Task routes nested under projects
router.post("/:projectId/tasks", isAuth, createTask);
router.get("/:projectId/tasks", isAuth, getProjectTasks);
router.patch("/:projectId/tasks/:taskId", isAuth, updateTask);

module.exports = router;