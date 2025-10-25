import jwt from "jsonwebtoken";

const createTokenAndSaveCookie = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_TOKEN, {
    expiresIn: "10d",
  });

  const isProduction = process.env.NODE_ENV === "production";

  res.cookie("jwt", token, {
    maxAge: 10 * 24 * 60 * 60 * 1000, // 10 days
    httpOnly: true, // Prevents XSS attacks
    // Use 'lax' for development (HTTP) or production if frontend/backend are same-site.
    // Use 'none' ONLY for cross-site production (HTTPS) scenarios.
    sameSite: isProduction ? "none" : "lax",
    secure: isProduction, // Secure flag only in production (HTTPS)
  });
};
export default createTokenAndSaveCookie;