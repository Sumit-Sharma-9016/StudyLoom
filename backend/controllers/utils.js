import jwt from 'jsonwebtoken';

const genToken = (userId, res) => {
    try {
        const token = jwt.sign({userId}, process.env.JWT_SECRET_KEY, {
            expiresIn:"7d"
        });

        res.cookie('jwt', token, {
            maxAge: 7*24*60*60*1000,
            httpOnly: true, // prevents XSS attacks cross-site scripting attacks
            sameSite: "strict", // prevents CSRF - cross site request forgery attacks
            secure: process.env.NODE_ENV != "development",
        });
        return token;
    } catch (error) {
        res.status(400).json({message: "Error in generating token!"});
    }
}

export default genToken;



