const router = require("express").Router();
const { getMyApplications } = require("../controllers/application.controller");
const isAuth = require("../middleware/jwt");

router.get("/my-applications", isAuth, getMyApplications);

module.exports = router;