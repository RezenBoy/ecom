// const jwt = require("jsonwebtoken");

// module.exports = (req, res, next) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader) {
//     return res.status(401).json({ message: "No token provided" });
//   }

//   // Expected format: "Bearer <token>"
//   const token = authHeader.split(" ")[1];

//   if (!token) {
//     return res.status(401).json({ message: "Invalid auth format" });
//   }

//   try {
//     // 🔥 MUST MATCH THE SECRET USED IN LOGIN
//     const decoded = jwt.verify(token, "SECRET_KEY_123");

//     // Attach user info for controllers
//     req.user = decoded;      // BEST PRACTICE
//     req.userId = decoded.id; // backward compatible

//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Token is invalid or expired" });
//   }
// };
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // "Bearer <token>"
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "SECRET_KEY_123");
    req.userId = decoded.id;   // 🔑 used by cart
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};