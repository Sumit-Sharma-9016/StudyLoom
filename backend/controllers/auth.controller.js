import User from '../models/user.model.js';
import bcrypt from 'bcryptjs'
import genToken from "./utils.js";

export const signup = async(req, res) => {
    const {username, email, password} = req.body;
    try {
        if(!username || !email || !password) {
            return res.status(400).json({message: "All feids required!"});
        }

        const exist = await User.findOne({email});

        if(exist) {
            return res.status(400).json({message: "User already exist!"});
        }

        const existUsername = await User.findOne({username});
        
        if(existUsername) {
            return res.status(400).json({message: "Username already taken!"})
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        })

        if(newUser) {
            genToken(newUser._id, res);
            await newUser.save();
            return res.status(201).json({message: "Registered successfully!"})
        } else {
            res.status(400).json({message: 'Invalid user data!'})
        }
    } catch (error) {
        console.log("Error:" + error.message)
        res.status(500).json({message: "Internal server error!"})
    }
}
export const login = async (req, res) => {
    const {email, password} = req.body;
    try {
        const user = await User.findOne({email});
        
        if(!user) {
            return res.status(400).json({ message: "Invalid user credentials!" })
        }

        if(!bcrypt.compareSync(password, user.password)) {
            return res.status(400).json({message: "Invalid user credentials!"})
        }

        genToken(user._id, res);    

        return res.status(200).json({message: "Login successfully!"})
    } catch (error) {
        console.log("Error:" + error.message)
        return res.status(500).json({message: "Internal server error!"})
    }
}
export const logout = (req, res) => {
    try {
        res.cookie("jwt", "", {maxAge: 0})
        return res.status(200).json({message: "Logout successfully!"})
    } catch (error) {
        console.log("Error:" + error.message)
        return res.status(500).json({message: "Internal server error!"})
    }
}

