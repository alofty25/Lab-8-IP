const express = require("express");
const app = express();
const courseRouter = require("./routes/courseRouter");
const mongoose = require("mongoose");

const PORT =  3000;
const MONGO_URI =  "mongodb+srv://afarag70325_db_user:1212@lotfydb.cusracr.mongodb.net/?appName=lotfyDB";
app.use(express.json());

async function connectToDatabase() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Connected to database successfully");
    }
    catch(err) {
        console.error("Failed to connect to database:", err.message);
        // Optional: process.exit(1) if you want the server to stop on connection failure
    }
}

connectToDatabase().then(() => {
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
});
app.get("/", (req, res) => res.sendFile("public/index.html", {root: __dirname})).use(express.static("public"));
app.use("/courses", courseRouter);