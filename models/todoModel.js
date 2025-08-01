const fs = require("fs");
const path = require("path");
const dbPath = path.join(__dirname, "../db.json");

function readData() {
  const data = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  return data.todos;
}

function writeData(todos) {
  fs.writeFileSync(dbPath, JSON.stringify({ todos }, null, 2));
}

module.exports = { readData, writeData };
