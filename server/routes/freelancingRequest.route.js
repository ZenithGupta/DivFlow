const router = require("express").Router();
const {
  createRequest,
  getAllOpenRequests,
  applyForRequest,
  getApplicationsForRequest,
  decideOnApplication,
   getRequest,
   getRequestsForProject,
} = require("../controllers/freelancingRequest.controller");
const isAuth = require("../middleware/jwt");

// For Lead Freelancer
router.post("/", isAuth, createRequest);
router.get("/:requestId/applications", isAuth, getApplicationsForRequest);
router.patch("/applications/:applicationId", isAuth, decideOnApplication);
router.get("/:requestId", isAuth, getRequest);
router.get("/project/:projectId", isAuth, getRequestsForProject);

// For other freelancers
router.get("/", isAuth, getAllOpenRequests);
router.post("/:requestId/apply", isAuth, applyForRequest);

module.exports = router;