const Order = require("../models/order.model.js");
const Gig = require("../models/gig.model.js");
const createError = require("../utils/createError.js");
const Stripe = require("stripe");

// This controller handles the creation of a Stripe Payment Intent
exports.intentPayment = async (req, res, next) => {
  // Initialize Stripe with your secret key
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  try {
    const { id } = req.params;
    // Find the gig the user wants to purchase
    const gig = await Gig.findById(id);
    // FIX: Corrected a typo here from !Gig to !gig
    if (!gig) return next(createError(404, "Gig not found"));

    if (gig.userId.toString() === req.user.id)
      return next(createError(400, "You can't buy your own gig"));
      
    // Create a PaymentIntent with Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: gig.price * 100, // Amount in cents
      currency: "inr",
      metadata: { integration_check: "accept_a_payment" },
    });

    // Create a new order record in your database
    const order = await Order.create({
      gig: gig._id,
      seller: gig.userId,
      buyer: req.user.id,
      price: gig.price,
      payment_intent: paymentIntent.id,
    });

    // Send the client secret back to the frontend
    return res
      .status(200)
      .json({ success: true, data: paymentIntent.client_secret, order });
  } catch (err) {
    next(err);
  }
};

// This function confirms the order after a successful payment
exports.completeOrder = async (req, res, next) => {
  try {
    const orders = await Order.findOneAndUpdate(
      { payment_intent: req.params.payment_intent },
      { isCompleted: true },
      { new: true }
    );
    const gig = await Gig.findById(orders.gig);
    gig.sales += 1;
    await gig.save();
    return res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

// Controller to get all orders for a user
exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({
      ...(req.user.isSeller ? { seller: req.user.id } : { buyer: req.user.id }),
      isCompleted: true,
    })
      .populate("gig")
      .populate("seller", "username country img")
      .populate("buyer", "username country img");
    return res.status(200).json({
      status: "success",
      data: orders,
    });
  } catch (err) {
    next(err);
  }
};

  