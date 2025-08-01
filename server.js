const express = require("express");
const todoRoutes = require("./routes/todoRoutes");

const app = express();
app.use(express.json());

app.use("/todos", todoRoutes);

app.use("*", (req, res) => {
  res.status(404).json({ msg: "404 Not Found" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
