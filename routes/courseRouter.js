const express = require('express');
const Course = require('../models/Course');
const router = express.Router();

// GET all courses
router.get('/', async (req, res) => {
    try {
        const courses = await Course.find();
        res.status(200).json(courses);
    } catch (err) {
        console.error("GET / error:", err);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
});

// POST a new course
router.post('/', async (req, res) => {
    try {
        console.log("POST / body:", req.body);
        const newCourse = await Course.create(req.body);
        res.status(201).json({ message: "Course created successfully", data: newCourse });
    } catch (err) {
        console.error("POST / error:", err);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
});

// GET course by ID
router.get('/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: "Course not found" });
        res.status(200).json(course);
    } catch (err) {
        console.error("GET /:id error:", err);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
});

// DELETE course by ID
router.delete('/:id', async (req, res) => {
    try {
        console.log("DELETE /:id id:", req.params.id);
        const deletedCourse = await Course.findByIdAndDelete(req.params.id);
        if (!deletedCourse) return res.status(404).json({ message: "Course not found" });
        res.status(200).json({ message: "Course deleted successfully" });
    } catch (err) {
        console.error("DELETE /:id error:", err);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
});

// UPDATE course by ID
router.put('/:id', async (req, res) => {
    try {
        console.log("PUT /:id id:", req.params.id, "body:", req.body);
        const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedCourse) return res.status(404).json({ message: "Course not found" });
        res.status(200).json(updatedCourse);
    } catch (err) {
        console.error("PUT /:id error:", err);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
});

module.exports = router;