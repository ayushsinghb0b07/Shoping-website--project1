import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {

    try {

       let token = req.headers.authorization || req.headers.Authorization || req.get('authorization') || req.get('Authorization');
       if (token && token.startsWith('Bearer ')) {
          token = token.slice(7);
       }
       if (!token) {
          token = req.headers.token || req.get('token');
       }

       if (!token) {
          return res.status(401).json({ success: false, message: "Not Authorized, Login Again" });
       }

       const token_decode = jwt.verify(token, process.env.JWT_SECRET);
       if (token_decode.role !== "admin") {
          return res.status(401).json({ success: false, message: "Not Authorized, Login Again" });
       }

       next()

    } catch (error) {
        res.status(401).json({ success: false, message: "Unauthorized" });
    }
}

export default adminAuth;