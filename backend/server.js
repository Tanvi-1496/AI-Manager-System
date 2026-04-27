const express = require('express');
const cors = require('cors');
const User = require("./models/User");
const app = express();
const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://vibhavari14092006_db_user:Tanvi%401496@cluster0.zpc6gbv.mongodb.net/ai_manager")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const taskSchema = new mongoose.Schema({
    title: String,
    description: String,
    assignedTo: String,
    status: {
        type: String,
        default: "Pending"
    },
    priority: String,
    deadline: Date,
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const Task = mongoose.model("Task", taskSchema);

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post("/addTask", async (req, res) => {
        const { title, description, assignedTo, priority, deadline } = req.body;

        const newTask = new Task({
            title,
            description,
            assignedTo,
            priority,
            deadline
        });
 
        await newTask.save();

         res.send("Task saved in database");
});

app.get("/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        res.status(500).send("Error fetching tasks");
    }
});

app.delete("/deleteTask/:id", async (req, res) => {
    try {
        const id = req.params.id;

        await Task.findByIdAndDelete(id);

        res.send("Task deleted");
    } catch (error) {
        res.status(500).send("Error deleting task");
    }
});


app.put("/updateStatus/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { status } = req.body;

        await Task.findByIdAndUpdate(id, { status });

        res.send("Status updated");
    } catch (error) {
        res.status(500).send("Error updating status");
    }
});

app.post("/signup", async (req, res) => {
    try {
        const { name, email, password, role, skills } = req.body;

        const newUser = new User({
            name,
            email,
            password,
            role,
            skills
        });

        await newUser.save();

        res.status(201).json({
            message: "User created successfully",
            user: newUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating user",
            error: error.message
        });
    }
});


app.listen(5000, () => {
    console.log('Server is running on port 5000');
});