const { Router } = require("express");
const todoController = require("../controllers/todo.controller");


const todoRouter = Router();

todoRouter.post("/", todoController.CREATE);
todoRouter.get("/", todoController.GET_ALL);
todoRouter.put("/:id", todoController.UPDATE);
todoRouter.delete("/:id", todoController.DELETE);

module.exports = todoRouter;