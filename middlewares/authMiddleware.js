import jwt from "jsonwebtoken";

export const protect = (roles = []) => {
  return (req, res, next) => {
    console.log("Executing protect middleware");
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    console.log("Token received:", token);
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log("Decoded token:", decoded);

      // Kiểm tra role
      console.log("Required roles:", roles);
      console.log("User role from token:", decoded.role);
      if (roles.length && !roles.includes(decoded.role)) {
        console.log("Access denied: Insufficient role");
        return res
          .status(403)
          .json({ message: "Forbidden: insufficient role" });
      }

      console.log("Decoded token is valid, assigning to req.user:", decoded);
      req.user = decoded; // gắn user info vào request
      console.log("req.user after assignment:", req.user);
      console.log("Access granted for user:", req.user.email);
      next();
    } catch (error) {
      console.error("Token verification error:", error);
      res.status(401).json({ message: "Invalid token" });
    }
  };
};
