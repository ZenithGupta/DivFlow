const jwt = require("jsonwebtoken");
const createError = require("../utils/createError");

const isAuth = (req, res, next) => {
  // FIX: Changed from req.cookies.token to req.cookies.accessToken
  const token = req.cookies.accessToken;

  if (!token) {
    return next(createError(401, "You are not authorized to access this route"));
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      // If the token is invalid (e.g., expired or tampered with), send an error
      return next(createError(403, "Token is not valid!"));
    }

    // If verification is successful, attach the decoded payload to the request object
    req.user = decoded;
    next();
  });
};

module.exports = isAuth;

