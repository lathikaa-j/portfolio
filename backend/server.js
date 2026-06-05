require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Project = require("./models/Project");
const Message = require("./models/Message");

const app = express();

app.use(express.json());

app.use(cors({
    origin: "*"
}));

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("❌ MongoDB Connection Error");
    console.log(err.message);
});



// Home Route
app.get("/", (req, res) => {
    res.send("Portfolio Backend Running");
});

// Temporary project add route
app.get("/add-project", async (req, res) => {
    try {
        const project = new Project({
            title: "Personal Portfolio Website",
            description: "Full Stack Portfolio using HTML, CSS, JS, Node.js and MongoDB",
            github: "https://github.com/yourusername/portfolio",
            image: "portfolio.png"
        });

        await project.save();

        res.send("✅ Project Added Successfully");
    }
    catch (error) {
        console.log(error);
        res.status(500).send("Error Adding Project");
    }
});

// Get all projects
app.get("/projects", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
});

// Contact form
app.post("/contact", async (req, res) => {

    try {

        const { name, email, message } = req.body;

        const newMessage = new Message({
            name,
            email,
            message
        });

        await newMessage.save();

        res.status(201).json({
            success: true,
            message: "Message Saved"
        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            success: false
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});