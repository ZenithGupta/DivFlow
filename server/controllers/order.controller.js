const Order = require("../models/order.model");
const Gig = require("../models/gig.model");
const stripe = require("stripe")(process.env.STRIPE_KEY);

const intent = async (req, res, next) => {
  const gig = await Gig.findById(req.params.id); // req.params.id comes from gig.route.js (/:id/order)

  const paymentIntent = await stripe.paymentIntents.create({
    amount: gig.price * 100, // Amount in cents
    currency: "usd",
    automatic_payment_methods: {
      enabled: true,
    },
  });

  const newOrder = new Order({
    gigId: gig._id,
    img: gig.cover,
    title: gig.title,
    price: gig.price,
    sellerId: gig.userId,
    buyerId: req.userId, // From JWT middleware
    payment_intent: paymentIntent.id,
  });

  await newOrder.save();
  res.status(200).send({
    clientSecret: paymentIntent.client_secret,
  });
};

const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({
      ...(req.isSeller ? { sellerId: req.userId } : { buyerId: req.userId }),
      isCompleted: true, // Only fetch completed orders for display
    });
    res.status(200).send(orders);
  } catch (err) {
    next(err);
  }
};

const confirmOrder = async (req, res, next) => {
  try {
    // Find the order using the paymentIntentId from the URL
    const order = await Order.findOneAndUpdate(
      { payment_intent: req.params.paymentIntentId },
      { $set: { isCompleted: true } },
      { new: true } // Return the updated document
    );

    if (!order) {
      return res.status(404).send("Order not found or payment intent ID invalid.");
    }

    res.status(200).send("Order has been confirmed!");
  } catch (err) {
    next(err);
  }
};

module.exports = { intent, getOrders, confirmOrder };