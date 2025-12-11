const { globalError } = require("shokhijakhon-error-handler");
const TodoModel = require("../models/Todo.model");


module.exports = {
    async CREATE(req, res) {
        try {
            const todoData = { ...req.body, userId: req.user._id };
            const todo = await TodoModel.create(todoData);
            return res.status(201).json(todo);
        } catch (err) {
            return globalError(err, res);
        }
    },
    async GET_ALL(req, res) {
        try {
            const todos = await TodoModel.find({ userId: req.user._id });
            return res.json(todos);
        } catch (err) {
            return globalError(err, res);
        }
    },
    async UPDATE(req, res) {
        try {
            const { id } = req.params;
            const updatedTodo = await TodoModel.findByIdAndUpdate(id, req.body, { new: true });
            return res.json(updatedTodo);
        } catch (err) {
            return globalError(err, res);
        }
    },
    async DELETE(req, res) {
        try {
            const { id } = req.params;
            await TodoModel.findByIdAndDelete(id);
            return res.status(204).send();
        } catch (err) {
            return globalError(err, res);
        }
    }
}