const router = require("express").Router();

const {
  addGig,
  deleteGig,
  getGig,
  getAllGigs,
} = require("../controllers/gig.controller");

const reviewRouter = require("./review.route");
const orderRouter = require("./order.route");

const isAuth = require("../middleware/jwt");

router.route("/").post(isAuth, addGig).get(getAllGigs);
router.route("/:id").get(getGig).delete(isAuth, deleteGig);

// FIX: The order router is now correctly nested under the gig ID
router.use("/:id/order", orderRouter);
router.use("/:id/reviews", reviewRouter);


module.exports = router;