const { readData, writeData } = require("../models/todoModel");

function getAllTodos(req, res) {
  const todos = readData();
  res.status(200).json(todos);
}

function addTodo(req, res) {
  const todos = readData();
  const { title, completed } = req.body;
  const id = todos.length ? todos[todos.length - 1].id + 1 : 1;
  const newTodo = { id, title, completed: completed || false };
  todos.push(newTodo);
  writeData(todos);
  res.status(201).json({ msg: "Todo Added", newTodo });
}

function updateTodo(req, res) {
  const todos = readData();
  const id = Number(req.params.id);
  const index = todos.findIndex(todo => todo.id === id);
  if (index === -1) return res.status(404).json({ msg: "Todo Not Found" });

  todos[index] = { ...todos[index], ...req.body };
  writeData(todos);
  res.status(200).json({ msg: "Todo Updated", updated: todos[index] });
}

function deleteTodo(req, res) {
  const todos = readData();
  const id = Number(req.params.id);
  const index = todos.findIndex(todo => todo.id === id);
  if (index === -1) return res.status(404).json({ msg: "Todo Not Found" });

  const removed = todos.splice(index, 1);
  writeData(todos);
  res.status(200).json({ msg: "Todo Deleted", deleted: removed[0] });
}

function searchTodos(req, res) {
  const todos = readData();
  const q = req.query.q?.toLowerCase();
  if (!q) return res.status(400).json({ msg: "Query 'q' is required" });

  const results = todos.filter(todo => todo.title.toLowerCase().includes(q));
  res.status(200).json(results);
}

module.exports = { getAllTodos, addTodo, updateTodo, deleteTodo, searchTodos };
