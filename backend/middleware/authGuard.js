function authGuard(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({
      success: false,
      message: "Authorization header is required",
    });
  }

  if (!authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Invalid authorization format",
    });
  }

  const token = authorization.split(" ")[1];

  if (!token.startsWith("quickbite-demo-token:")) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }

  const customerId = token.split(":")[1];

  if (!customerId) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }

  req.customerId = customerId;

  next();
}

module.exports = authGuard;