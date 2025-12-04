export const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("AUTH HEADER:", authHeader); // 👀 log what frontend sends
  if (!authHeader) return res.status(401).json({ msg: 'No auth token, access denied' });

  const token = authHeader.split(" ")[1];
  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    console.log("VERIFIED PAYLOAD:", verified); // 👀 log decoded token
    req.user = verified;
    next();
  } catch (err) {
    console.error("JWT VERIFY ERROR:", err.message);
    res.status(401).json({ msg: 'Invalid token' });
  }
};