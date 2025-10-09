const User = require("../models/user.model");
const createError = require("../utils/createError");

// A helper function to create, sign, and send the token in a cookie
const sendToken = (user, statusCode, res) => {
  // Use the method from your user model to create the token
  const token = user.getSignToken();

  // FIX: This section is corrected to prevent the 'TypeError'.
  // It safely parses the environment variable and provides a default value.
  const expiresInDays = parseInt(process.env.JWT_COOKIE_EXPIRE, 10);

  // Check if the environment variable is a valid number, otherwise default to 30 days.
  if (isNaN(expiresInDays)) {
    console.warn(
      "Warning: JWT_COOKIE_EXPIRE is not set or is not a valid number. Defaulting to 30 days."
    );
  }

  // Options for the cookie
  const options = {
    // Calculate the expiration date. Default to 30 days if the env var is invalid.
    expires: new Date(
      Date.now() + (expiresInDays || 30) * 24 * 60 * 60 * 1000
    ),
    // httpOnly prevents the cookie from being accessed by client-side JavaScript, for security
    httpOnly: true,
    // For production, you should also set 'secure: true' if using HTTPS
    // secure: process.env.NODE_ENV === "production",
  };

  // The password hash should not be included in the response
  user.password = undefined;

  res.status(statusCode).cookie("accessToken", token, options).json({
    success: true,
    user,
    token,
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    // Mongoose's .create() will trigger the 'pre-save' hook in your User model to hash the password
    const user = await User.create(req.body);

    // Send the token and user data as a response
    sendToken(user, 201, res);
  } catch (err) {
    // FIX: Add specific handling for the duplicate key error (E11000)
    if (err.code === 11000) {
      // Determine which unique field caused the error (e.g., username or email)
      const field = Object.keys(err.keyValue)[0];
      const message = `An account with this ${field} already exists.`;
      // Send a 409 Conflict status code, which is more appropriate than a 500
      return next(createError(409, message));
    }
    // For all other errors, pass them to the generic error handling middleware
    next(err);
  }
};

// @desc    Login a user
// @route   POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    // Check if username and password were provided
    if (!username || !password) {
      return next(createError(400, "Please provide a username and password"));
    }

    // Find the user by their username
    const user = await User.findOne({ username: username });

    // Check if user exists and if the password matches the hash in the database
    if (!user || !(await user.isPasswordMatch(password))) {
      return next(createError(401, "Invalid username or password"));
    }

    // Send the token and user data as a response
    sendToken(user, 200, res);
  } catch (err) {
    next(err);
  }
};

// @desc    Logout a user
// @route   POST /api/auth/logout
exports.logout = (req, res, next) => {
  // To log out, we just clear the cookie containing the token
  res
    .clearCookie("accessToken", {
      sameSite: "none",
      secure: true,
    })
    .status(200)
    .send("User has been logged out.");
};

