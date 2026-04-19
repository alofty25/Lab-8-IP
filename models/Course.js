const mongoose = require("mongoose");

const course = new mongoose.Schema({
    code: { type: Number, unique: true },
    title: { type: String, required: true },
    description: String,
    instructorName: String,
    price: Number,
    category: String,
    numberOfStudents: { type: Number, default: 0 },
});

module.exports = mongoose.model("Course", course);