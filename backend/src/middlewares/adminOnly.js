const adminOnly = (req, res, next) => {
  // simple admin check (for now)
  const isAdmin = req.headers["x-admin"];

  if (isAdmin !== "true") {
    return res.status(403).json({
      message: "Admin access required",
    });
  }

  next();
};

export default adminOnly;
