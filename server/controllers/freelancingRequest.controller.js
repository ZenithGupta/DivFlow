const FreelancingRequest = require("../models/freelancingRequest.model");
const Project = require("../models/project.model");
const createError = require("../utils/createError");
const Application = require("../models/application.model");


// For Lead Freelancers to post a request
exports.createRequest = async (req, res, next) => {
  try {
    const project = await Project.findById(req.body.projectId);

    if (!project) {
        return next(createError(404, "Project not found."));
    }

    // Ensure the person creating the request is the lead freelancer for that project
    if (project.leadFreelancerId.toString() !== req.user.id) {
        return next(createError(403, "Only the lead freelancer can create a request for this project."));
    }
    
    const newRequest = new FreelancingRequest({
      ...req.body,
      leadFreelancerId: req.user.id,
    });

    const savedRequest = await newRequest.save();
    res.status(201).json(savedRequest);

  } catch (err) {
    next(err);
  }
};

// For other freelancers to see all open requests
exports.getAllOpenRequests = async (req, res, next) => {
    try {
        const requests = await FreelancingRequest.find({ status: 'open' })
            .populate("leadFreelancerId", "username img")
            .sort({ createdAt: -1 });
        res.status(200).json(requests);
    } catch (err) {
        next(err);
    }
};

// For Freelancers to apply to a request
exports.applyForRequest = async (req, res, next) => {
  if (!req.user.isSeller) {
    return next(createError(403, "Only freelancers can apply for requests."));
  }
  try {
    const requestId = req.params.requestId;
    const { coverLetter } = req.body;

    // Check if already applied
    const existingApplication = await Application.findOne({
      freelancingRequestId: requestId,
      freelancerId: req.user.id,
    });

    if (existingApplication) {
      return next(createError(409, "You have already applied for this request."));
    }

    const newApplication = new Application({
      freelancingRequestId: requestId,
      freelancerId: req.user.id,
      coverLetter,
    });

    await newApplication.save();
    res.status(201).json({ message: "Application submitted successfully.", application: newApplication });

  } catch (err) {
    next(err);
  }
};

// For Lead Freelancer to see applications for their request
exports.getApplicationsForRequest = async (req, res, next) => {
  try {
    const request = await FreelancingRequest.findById(req.params.requestId);
    if (request.leadFreelancerId.toString() !== req.user.id) {
      return next(createError(403, "You can only view applications for your own requests."));
    }
    const applications = await Application.find({ freelancingRequestId: req.params.requestId }).populate("freelancerId", "username img");
    res.status(200).json(applications);
  } catch (err) {
    next(err);
  }
};

// For Lead Freelancer to accept/reject an application
exports.decideOnApplication = async (req, res, next) => {
    try {
        const { applicationId } = req.params;
        const { status } = req.body; // "accepted" or "rejected"

        const application = await Application.findById(applicationId).populate('freelancingRequestId');
        if (!application) {
            return next(createError(404, "Application not found."));
        }

        if (application.freelancingRequestId.leadFreelancerId.toString() !== req.user.id) {
            return next(createError(403, "You are not authorized to decide on this application."));
        }

        application.status = status;
        await application.save();

        if (status === 'accepted') {
            // Add freelancer to the project team
            const project = await Project.findById(application.freelancingRequestId.projectId);
            project.team.push(application.freelancerId);
            await project.save();

            // Check if the request slots are now full
            const acceptedCount = await Application.countDocuments({ 
                freelancingRequestId: application.freelancingRequestId._id, 
                status: 'accepted' 
            });

            if (acceptedCount >= application.freelancingRequestId.slots) {
                application.freelancingRequestId.status = 'closed';
                await application.freelancingRequestId.save();
            }
        }

        res.status(200).json({ message: `Application ${status}.`, application });
    } catch (err) {
        next(err);
    }
};

exports.getRequest = async (req, res, next) => {
    try {
        const request = await FreelancingRequest.findById(req.params.requestId)
            .populate("leadFreelancerId", "username img");
        if (!request) {
            return next(createError(404, "Request not found."));
        }
        res.status(200).json(request);
    } catch (err) {
        next(err);
    }
};

exports.getRequestsForProject = async (req, res, next) => {
    try {
        const requests = await FreelancingRequest.find({ projectId: req.params.projectId });
        res.status(200).json(requests);
    } catch (err) {
        next(err);
    }
};

exports.decideOnApplication = async (req, res, next) => {
    try {
        const { applicationId } = req.params;
        const { status } = req.body; // "accepted" or "rejected"

        const application = await Application.findById(applicationId).populate('freelancingRequestId');
        if (!application) {
            return next(createError(404, "Application not found."));
        }

        if (application.freelancingRequestId.leadFreelancerId.toString() !== req.user.id) {
            return next(createError(403, "You are not authorized to decide on this application."));
        }

        // Prevent changing status if not pending
        if (application.status !== 'pending') {
            return next(createError(400, `This application has already been ${application.status}.`));
        }

        application.status = status;
        await application.save();

        if (status === 'accepted') {
            // --- MODIFICATION ---
            // Use $addToSet to prevent adding a user to the team if they're already in it.
            await Project.findByIdAndUpdate(
                application.freelancingRequestId.projectId,
                { $addToSet: { team: application.freelancerId } }
            );
            // --- END MODIFICATION ---

            // Check if the request slots are now full
            const acceptedCount = await Application.countDocuments({ 
                freelancingRequestId: application.freelancingRequestId._id, 
                status: 'accepted' 
            });

            if (acceptedCount >= application.freelancingRequestId.slots) {
                application.freelancingRequestId.status = 'closed';
                await application.freelancingRequestId.save();
            }
        }

        res.status(200).json({ message: `Application ${status}.`, application });
    } catch (err) {
        next(err);
    }
};