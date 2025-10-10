const router = require("express").Router();
const {
  createJob,
  getClientJobs,
  getBidsForJob,
  getAllOpenJobs,
  placeBid,
  awardJob,
  getJob,
} = require("../controllers/job.controller");
const isAuth = require("../middleware/jwt");

// Client Routes
router.post("/", isAuth, createJob); // For clients to post a new job
router.get("/my-jobs", isAuth, getClientJobs); // For clients to see their posted jobs
router.get("/:jobId", isAuth, getJob); // Add this line
router.get("/:jobId/bids", isAuth, getBidsForJob); // For a client to see all bids on a specific job
router.post("/:jobId/award/:bidId", isAuth, awardJob); 

// Freelancer Routes
router.get("/", isAuth, getAllOpenJobs); // For freelancers to see all open jobs
router.post("/:jobId/bid", isAuth, placeBid); // For a freelancer to place a bid on a job

module.exports = router;
