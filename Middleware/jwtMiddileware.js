const jwt = require('jsonwebtoken');

const jwtMiddleware = (req, res, next) => {
  console.log("inside jwtMiddleware");

  try {
    const authHeader = req.headers["authorization"];

    if (!authHeader) {
      return res.status(401).json({ error: "Authorization header missing" });
    }

    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({ error: "Invalid authorization header format" });
    }
    const token = parts[1];
    const jwtResponse = jwt.verify(token, process.env.JWT_Secret);
    req.payload = jwtResponse.userId; 
    next();
  } catch (err) {
    console.error("JWT Error:", err);
    return res.status(403).json({ error: err.message });
  }
};

module.exports = jwtMiddleware;
