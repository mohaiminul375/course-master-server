import mongoose from "mongoose";
const courseModel = mongoose.Schema({
    createBy: {
        type: String,
        required: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please provide a valid email address",
        ],
    },
    courseId: {
        type: String,
        required: true,
    },
    course_title: {
        type: String,
        required: true,
    },
    instructor: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    batch: {
        type: String,
        required: true,
        enum: ['Batch-1', 'Batch-2', 'Batch-3']
    },
    status: {
        type: String,
        required: true,
        enum: ['Published', 'Unpublished',]
    },
    syllabus: {
        type: [String],
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
}, {
    timestamps: true
})

export const Course = mongoose.model("Course", courseModel)