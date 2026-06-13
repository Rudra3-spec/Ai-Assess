const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const [scheme, token] = String(req.headers.authorization || "").split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Your session is invalid or expired." });
  }
};

const roleOnly = (role) => (req, res, next) => {
  if (req.user?.role !== role) {
    return res.status(403).json({ message: `Access denied: ${role}s only.` });
  }
  return next();
};

module.exports = {
  protect,
  studentOnly: roleOnly("student"),
  teacherOnly: roleOnly("teacher"),
};
