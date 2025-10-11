const router = require("express").Router();
const {
  intent,
  getOrders,
  confirmOrder, // You'll need this function
} = require("../controllers/order.controller");
const isAuth = require("../middleware/jwt");

router.post("/create-payment-intent", isAuth, intent);
router.get("/", isAuth, getOrders);
router.patch("/:paymentIntentId", isAuth, confirmOrder); // New route to confirm order

module.exports = router;