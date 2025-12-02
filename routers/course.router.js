import { Router } from "express";
const router = Router();
import { Course } from "../models/course.model.js";

router.post('/create-course', async (req, res) => {
    try {
        const lastCourse = await Course.findOne().sort({ createdAt: -1 });
        let nextCourseId = "001";
        if (lastCourse?.courseId) {
            const numberId = parseInt(lastCourse.courseId, 10) + 1;
            nextCourseId = numberId.toString().padStart(3, "0");
        }
        const newCourse = new Course({
            ...req.body,
            courseId: nextCourseId,
        });
        await newCourse.save();
        res.status(201).json({
            success: true,
            message: "Course created successfully",
            course: newCourse,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
});

router.get('/', async (req, res) => {
    const result = await Course.find();
    res.send(result)
})


export default router;