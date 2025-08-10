import jwt from 'jsonwebtoken'
import User from '../models/user.model.js';
const userAuth = async(req, res, next) => {
    const token = req.cookies.jwt;
    if(!token) {
        return res.status(400).json({message: "Unauthorized access! no token provided."});
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
        
        if(!decoded) {
            return res.status(400).json({message: "Unauthorized access!"});
        }

        const user = await User.findById(decoded.userId).select("-password");

        if(!user) {
            return res.status(400).json({message: "User not found!"});
        } 

        req.user = user;
        next();
    } catch (error) {
        console.log("Error:", error.message);
        return res.status(500).json({message: "Internal server error!"});
    }
}


export default userAuth;