const jwt = require("jsonwebtoken");
const createError = require("../utils/createError");

const isAuth = (req, res, next) => {
  // FIX: Changed from req.cookies.token to req.cookies.accessToken
  const token = req.cookies.accessToken;
  
  if (!token) {
    return next(createError(401, "You are not authorized to access this route. No token found."));
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      // Provide a more specific error for debugging if the token is invalid
      return next(createError(403, "Token is not valid."));
    }
    req.user = decoded;
    next();
  });
};

module.exports = isAuth;
