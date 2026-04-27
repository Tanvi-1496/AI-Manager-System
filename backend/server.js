const express = require('express');
const cors = require('cors');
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

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});