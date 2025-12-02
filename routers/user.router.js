import { Router } from "express";
const router = Router();
import { User } from "../models/user.model.js";
// import authenticateUser from "../middleware/verifyToken.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from 'uuid';
//Create a New User
router.post('/register', async (req, res) => {
    try {
        // console.log(req.body)
        const { name, email, password, avatar } = req.body;

        const existingUser = await User.findOne({
            email
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "already have an account"
            });
        }
        // create a student id
        const studentId = uuidv4().replace(/\D/g, "").substring(0, 5);
        // hashed password
        const hashedPassword = bcrypt.hashSync(password, 10);
        const newUser = new User({
            studentId: studentId,
            name,
            email,
            avatar,
            password: hashedPassword,
        })

        await newUser.save();
        console.log(newUser)
        res.status(200).json({ success: true, message: 'register successfully please login' });
    } catch (error) {
        res.status(500).json({ message: `failed to signup: ${error}` });
    }
})
// get all users data
router.get('/', async (req, res) => {
    const result = await User.find();
    res.send(uuid)
})

export default router;