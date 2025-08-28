
import jwt from "jsonwebtoken";

const jwtKey = process.env.JWT_SECRET || "jwt";


export function verifyToken(req, res, next) {
  const bearerHeader = req.headers['authorization'];

  if (typeof bearerHeader !== 'undefined') {
    const token = bearerHeader.split(' ')[1];

    jwt.verify(token, jwtKey, (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: "Invalid token" });
      } else {
        req.user = decoded;
        next();
      }
    });
  } else {
    return res.status(403).json({ message: "Token not provided" });
  }
  
}
