const Project = require("../models/project.model");
const Task = require("../models/task.model");
const createError = require("../utils/createError");

// Lead Freelancer creates a task
exports.createTask = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.projectId);
        if (project.leadFreelancerId.toString() !== req.user.id) {
            return next(createError(403, "Only the lead freelancer can create tasks for this project."));
        }
        
        // Ensure the assigned user is part of the team
        if (!project.team.includes(req.body.assignedTo)) {
            return next(createError(400, "You can only assign tasks to team members."));
        }

        const newTask = new Task({
            ...req.body,
            projectId: req.params.projectId,
        });

        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (err) {
        next(err);
    }
};

// Any team member can view tasks
exports.getProjectTasks = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.projectId);

        // --- MODIFICATION ---
        // Check if user is either the client or on the team
        const isClient = project.clientId.toString() === req.user.id;
        const isOnTeam = project.team.map(id => id.toString()).includes(req.user.id);

        if (!isClient && !isOnTeam) {
            return next(createError(403, "You are not authorized to view tasks for this project."));
        }
        // --- END MODIFICATION ---

        const tasks = await Task.find({ projectId: req.params.projectId }).populate("assignedTo", "username img");
        res.status(200).json(tasks);
    } catch (err) {
        next(err);
    }
};

// Assigned freelancer updates a task
exports.updateTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.taskId);
        if (task.assignedTo.toString() !== req.user.id) {
            return next(createError(403, "You can only update tasks assigned to you."));
        }

        const updatedTask = await Task.findByIdAndUpdate(req.params.taskId, { $set: req.body }, { new: true });
        res.status(200).json(updatedTask);
    } catch (err) {
        next(err);
    }
};

// Get all projects a user is involved in (either as client or team member)
exports.getMyProjects = async (req, res, next) => {
    try {
        const query = req.user.isSeller 
            ? { team: req.user.id } 
            : { clientId: req.user.id };

        const projects = await Project.find(query)
            .populate('jobId', 'title')
            .populate('clientId', 'username')
            .populate('leadFreelancerId', 'username');
            
        res.status(200).json(projects);
    } catch (err) {
        next(err);
    }
};

exports.getProject = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.projectId)
            .populate('jobId', 'title desc')
            .populate('clientId', 'username img')
            .populate('leadFreelancerId', 'username img')
            .populate('team', 'username img');

        if (!project) {
            return next(createError(404, "Project not found."));
        }
        
        // Security check: ensure the current user is part of the project
        if (project.clientId._id.toString() !== req.user.id && !project.team.find(member => member._id.toString() === req.user.id)) {
            return next(createError(403, "You are not authorized to view this project."));
        }

        res.status(200).json(project);
    } catch (err) {
        next(err);
    }
};