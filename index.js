const express = require("express");
const cors = require("cors");
const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let todos = [];

app.get("/todo", (req, res) => {
  res.json(todos);
});

app.post("/todo", (req, res) => {
  const newTodo = req.body;
  todos.push(newTodo);
  res.json({ message: "Todo added", todos });
});

app.delete("/todo/:id", (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(todo => todo.id !== id);
  res.json({ message: "Todo deleted", todos });
});

app.patch("/todo/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.state = !todo.state;
    res.json({ message: "Todo updated", todos });
  } else {
    res.status(404).json({ message: "Todo not found" });
  }
});

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
