const express = require("express");
const {
  getAllTodos,
  addTodo,
  updateTodo,
  deleteTodo,
  searchTodos,
} = require("../controllers/todoController");

const router = express.Router();

router.get("/", getAllTodos);
router.post("/", addTodo);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);
router.get("/search", searchTodos);

module.exports = router;
