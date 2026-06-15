const express = require("express");
const router = express.Router();

const Todo = require("./todo");

// Get all todos
router.get("/", async (req, res) => {

    const todos = await Todo.find();

    res.json(todos);

});

// Add todo
router.post("/", async (req, res) => {

    const todo = new Todo({

        task: req.body.task,

        priority: req.body.priority,

        status: "Pending",

        dueDate: req.body.dueDate,

        startTime: req.body.startTime,

        endTime: req.body.endTime

    });

    await todo.save();

    res.json(todo);

});

// Update todo
router.put("/:id", async (req, res) => {

    const todo = await Todo.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(todo);

});

// Delete todo
router.delete("/:id", async (req, res) => {

    await Todo.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message: "Todo Deleted"
    });

});

module.exports = router;