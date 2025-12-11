const { Schema, model } = require("mongoose");

const todoSchema = new Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
    },
    description: {
        type: String,
        required: [true, "Description is required"],
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    isCompleted: {
        type: Boolean,
        default: false
    }
}, {
    versionKey: false,
    timestamps: true
});

module.exports = model("todos", todoSchema);