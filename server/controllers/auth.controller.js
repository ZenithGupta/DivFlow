const User = require("../models/user.model");
const createError = require("../utils/createError");
const jwt = require("jsonwebtoken");

// A helper function to create, sign, and send the token in a cookie
const sendToken = (user, statusCode, res) => {
  const token = user.getSignToken();

  const expiresInDays = parseInt(process.env.JWT_COOKIE_EXPIRE, 10) || 30;

  const options = {
    expires: new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000),
    httpOnly: true,
    // FIX: Conditionally set the secure and sameSite flags
    // In production, the cookie is secure and works across sites.
    // In development, it's not secure, allowing it to work on http://localhost.
    ...(process.env.NODE_ENV === "production" && {
      secure: true,
      sameSite: "none",
    }),
  };

  user.password = undefined;

  res.status(statusCode).cookie("accessToken", token, options).json({
    success: true,
    user,
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    sendToken(user, 201, res);
  } catch (err) {
    if (err.code === 11000) {
      const field = Object.keys(err.keyValue)[0];
      const message = `An account with this ${field} already exists.`;
      return next(createError(409, message));
    }
    next(err);
  }
};

// @desc    Login a user
// @route   POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return next(createError(400, "Please provide a username and password"));
    }

    const user = await User.findOne({ username: username });

    if (!user || !(await user.isPasswordMatch(password))) {
      return next(createError(401, "Invalid username or password"));
    }

    sendToken(user, 200, res);
  } catch (err) {
    next(err);
  }
};

// @desc    Logout a user
// @route   POST /api/auth/logout
exports.logout = (req, res, next) => {
  // FIX: Use the same conditional options when clearing the cookie
  res
    .clearCookie(
      "accessToken",
      process.env.NODE_ENV === "production"
        ? { sameSite: "none", secure: true }
        : {}
    )
    .status(200)
    .send("User has been logged out.");
};

