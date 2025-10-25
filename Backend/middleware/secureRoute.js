// This is our security checkpoint. It checks if users have a valid ticket (JWT token)
// before letting them access protected parts of our app. It's like a bouncer checking
// IDs at a club - no valid token, no entry.
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const secureRoute = async (req, res, next) => {
  // --- Start Added Logs ---
  console.log("--- secureRoute Middleware Triggered ---");
  console.log("Request Path:", req.path);
  console.log("Request Origin Header:", req.headers.origin); // See where the request came from
  console.log("Raw Request Cookies Header:", req.headers.cookie); // See the raw cookie header if present
  console.log("Parsed Request Cookies (via cookie-parser):", req.cookies); // See what cookie-parser found
  // --- End Added Logs ---

  try {
    const token = req.cookies.jwt; // Access the parsed cookie

    // --- Added Log for Token ---
    console.log("Extracted JWT Token:", token);
    // --- End Added Log ---

    if (!token) {
      console.error("Authorization denied: No token found in req.cookies.jwt"); // Specific log
      return res.status(401).json({ error: "No token, authorization denied" });
    }

    // ... (rest of the try block remains the same)
    const decoded = jwt.verify(token, process.env.JWT_TOKEN);
    if (!decoded) {
       console.error("Authorization denied: Invalid token");
      return res.status(401).json({ error: "Invalid Token" });
    }
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
       console.error("Authorization denied: No user found for token");
      return res.status(401).json({ error: "No user found" });
    }
    req.user = user;
    console.log("Authorization successful for user:", user.email); // Success log
    next();
  } catch (error) {
    console.error("Error within secureRoute middleware:", error.message); // Log specific error
    // Log token verification errors specifically
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
        console.error("JWT Verification Error:", error.message);
        return res.status(401).json({ error: `Token error: ${error.message}` });
    }
    res.status(500).json({ error: "Internal server error" });
  }
};
export default secureRoute;