const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({

    task: String,

    priority: String,

    status: {
        type: String,
        default: "Pending"
    },

    dueDate: String,

    startTime: String,

    endTime: String

});

module.exports = mongoose.model("Todo", todoSchema);