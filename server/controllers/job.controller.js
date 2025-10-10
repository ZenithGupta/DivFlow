const Job = require("../models/job.model");
const Bid = require("../models/bid.model");
const createError = require("../utils/createError");
const Project = require("../models/project.model"); 

// --- For Clients ---
exports.createJob = async (req, res, next) => {
  if (req.user.isSeller) {
    return next(createError(403, "Only clients can post a job."));
  }
  const newJob = new Job({
    clientId: req.user.id,
    ...req.body,
  });
  try {
    const savedJob = await newJob.save();
    res.status(201).json(savedJob);
  } catch (err) {
    next(err);
  }
};

exports.getClientJobs = async (req, res, next) => {
  if (req.user.isSeller) {
    return next(createError(403, "This route is for clients only."));
  }
  try {
    const jobs = await Job.find({ clientId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (err) {
    next(err);
  }
};

exports.getBidsForJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.jobId);
        if (job.clientId.toString() !== req.user.id) {
            return next(createError(403, "You can only view bids for your own jobs."));
        }
        const bids = await Bid.find({ jobId: req.params.jobId }).populate("freelancerId", "username img");
        res.status(200).json(bids);
    } catch (err) {
        next(err);
    }
};

// --- For Freelancers ---
exports.getAllOpenJobs = async (req, res, next) => {
    try {
        const jobs = await Job.find({ status: 'open' }).populate("clientId", "username country").sort({ createdAt: -1 });
        res.status(200).json(jobs);
    } catch (err) {
        next(err);
    }
}

exports.placeBid = async (req, res, next) => {
    if (!req.user.isSeller) {
        return next(createError(403, "Only freelancers can place bids."));
    }
    const newBid = new Bid({
        jobId: req.params.jobId,
        freelancerId: req.user.id,
        ...req.body
    });
    try {
        // Optional: Check if freelancer has already bid on this job
        const existingBid = await Bid.findOne({ jobId: req.params.jobId, freelancerId: req.user.id });
        if (existingBid) {
            return next(createError(409, "You have already placed a bid on this job."));
        }
        const savedBid = await newBid.save();
        res.status(201).json(savedBid);
    } catch (err) {
        next(err);
    }
};

exports.awardJob = async (req, res, next) => {
  try {
    const { jobId, bidId } = req.params;

    // 1. Find the job and verify the owner
    const job = await Job.findById(jobId);
    if (!job) {
      return next(createError(404, "Job not found."));
    }
    if (job.clientId.toString() !== req.user.id) {
      return next(createError(403, "You can only award your own jobs."));
    }
    if (job.status !== 'open') {
      return next(createError(400, "This job has already been awarded."));
    }

    // 2. Find the winning bid and the freelancer
    const bid = await Bid.findById(bidId);
    if (!bid) {
      return next(createError(404, "Bid not found."));
    }

    // 3. Update the job status
    job.status = 'awarded';
    job.awardedTo = bid.freelancerId;
    await job.save();

    // 4. Create a new project
    const newProject = new Project({
      jobId: job._id,
      clientId: job.clientId,
      leadFreelancerId: bid.freelancerId,
      team: [bid.freelancerId] // The lead freelancer is the first team member
    });
    const savedProject = await newProject.save();

    res.status(201).json({
      message: "Job awarded successfully!",
      project: savedProject
    });
  } catch (err) {
    next(err);
  }
};

exports.getJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.jobId);
        if (!job) return next(createError(404, "Job not found"));
        res.status(200).json(job);
    } catch (err) {
        next(err);
    }
};