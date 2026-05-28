const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // 🔥 Get Authorization header
    const authHeader = req.headers.authorization;

    console.log("AUTH HEADER:", authHeader); // 🧪 debug

    // ❌ If no header
    if (!authHeader) {
      return res.status(401).json({ message: "Unauthorized - No Token" });
    }

    // 🔥 Extract token (Bearer TOKEN)
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Unauthorized - Token Missing" });
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Save user in request
    req.user = decoded;

    next();
  } catch (error) {
    console.log("AUTH ERROR:", error.message);
    return res.status(403).json({ message: "Invalid Token" });
  }
};

module.exports = authMiddleware;