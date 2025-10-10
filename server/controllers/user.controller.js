const User = require("../models/user.model");
const Gig = require("../models/gig.model");
const Review = require("../models/review.model");
const createError = require("../utils/createError");

exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return next(createError(404, "User not found"));

    // Convert to a plain object to add custom properties
    const userProfile = user.toObject();
    userProfile.password = undefined; // Never send the password

    // If the user is a seller, fetch their gigs, reviews, and calculate ratings
    if (userProfile.isSeller) {
      // 1. Find all gigs by this freelancer
      const gigs = await Gig.find({ userId: req.params.id });
      const gigIds = gigs.map(gig => gig._id);

      // 2. Find all reviews for those gigs
      // We populate the 'user' field on the review, which refers to the client who wrote it
      const reviews = await Review.find({ gig: { $in: gigIds } })
        .populate('user', 'username img country')
        .sort({ createdAt: -1 });

      // 3. Calculate the average rating
      let totalStars = 0;
      reviews.forEach(review => {
        totalStars += review.star;
      });
      const avgRating = reviews.length > 0 ? (totalStars / reviews.length).toFixed(1) : 0;

      // 4. Attach the extra data to our response object
      userProfile.gigs = gigs;
      userProfile.reviews = reviews;
      userProfile.avgRating = avgRating;
      userProfile.reviewCount = reviews.length;
    }

    res.status(200).json({ user: userProfile });
  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(createError(404, "User not found"));

  if (user?.id.toString() !== req.user.id.toString())
    return next(createError(401, "You are not authorized to delete this user"));

  await User.findByIdAndDelete(req.params.id);
  res.status(200).json({ success: true });
};