const Application = require("../models/application.model");

// Get all applications submitted by the currently logged-in freelancer
exports.getMyApplications = async (req, res, next) => {
    if (!req.user.isSeller) {
        return res.status(200).json([]); // Clients have no applications
    }
    try {
        const applications = await Application.find({ freelancerId: req.user.id });
        res.status(200).json(applications);
    } catch (err) {
        next(err);
    }
};