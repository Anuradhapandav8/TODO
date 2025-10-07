import express from "express";

const app = express();
app.use(express.json());

let TODO_ITEMS = [
  { id: 1, 
    todoItem: "Finish office work",
     priority: "high",
      emoji: "💼", 
      isDone: false, 
      createdAt: new Date().toISOString() },

  { id: 2,
     todoItem: "Go to swimming",
     priority: "medium",
      emoji: "🏊", 
      isDone: false, 
      createdAt: new Date().toISOString() },
  { id: 3,
     todoItem: "Learn System Design", 
    priority: "low", 
    emoji: "📘",
     isDone: false, 
     createdAt: new Date().toISOString() },
];


app.get("/todos", (req, res) => {
  res.json({ success: true, data: TODO_ITEMS, message: "Todo items fetched successfully" });
});


app.get("/todos/:id/status", (req, res) => {
  const id = parseInt(req.params.id);
  const todoItem = TODO_ITEMS.find(item => item.id === id);

  if (todoItem) {
    res.json({ success: true, data: todoItem, message: "Todo item fetched successfully" });
  } else {
    res.status(404).json({ success: false, message: "Todo item not found" });
  }
});


app.post("/todos", (req, res) => {
  const { todoItem, priority, emoji } = req.body;
  if (!todoItem || !priority) {
    return res.status(400).json({ success: false, message: "todoItem and priority are required" });
  }

  const id = TODO_ITEMS.length === 0 ? 1 : TODO_ITEMS[TODO_ITEMS.length - 1].id + 1;
  const newTodo = { id, todoItem, priority, emoji: emoji || "", isDone: false, createdAt: new Date().toISOString() };
  TODO_ITEMS.push(newTodo);

  res.json({ success: true, data: newTodo, message: "Todo item added successfully" });
});


app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = TODO_ITEMS.findIndex(item => item.id === id);

  if (index !== -1) {
    const deleted = TODO_ITEMS.splice(index, 1);
    res.json({ success: true, message: "Todo item deleted successfully", data: deleted[0] });
  } else {
    res.status(404).json({ success: false, message: "Todo item not found" });
  }
});


app.get("/todos/search/:keyword", (req, res) => {
  const keyword = req.params.keyword.toLowerCase();
  const results = TODO_ITEMS.filter(item => item.todoItem.toLowerCase().includes(keyword));
  res.json({ success: true, data: results, message: results.length ? "Search results found" : "No results found" });
});


app.put("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = TODO_ITEMS.findIndex(item => item.id === id);

  if (index == -1) {
    const { todoItem, priority, emoji, isDone } = req.body;
    if (!todoItem || !priority) {
      return res.status(400).json({ success: false, message: "todoItem and priority are required" });
    }

    TODO_ITEMS[index] = {
      id,
      todoItem,
      priority,
      emoji: emoji || "",
      isDone: isDone || false,
      createdAt: TODO_ITEMS[index].createdAt,
    };

    res.json({ success: true, data: TODO_ITEMS[index], message: "Todo item updated successfully (PUT)" });
  } else {
    res.status(404).json({ success: false, message: "Todo item not found" });
  }
});


app.patch("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todoItem = TODO_ITEMS.find(item => item.id === id);

  if (todoItem) {
    const { todoItem: newTodoItem, priority, emoji, isDone } = req.body;

    if (newTodoItem !== undefined) todoItem.todoItem = newTodoItem;
    if (priority !== undefined) todoItem.priority = priority;
    if (emoji !== undefined) todoItem.emoji = emoji;
    if (isDone !== undefined) todoItem.isDone = isDone;

    res.json({ success: true, data: todoItem, message: "Todo item updated successfully (PATCH)" });
  } else {
    res.status(404).json({ success: false, message: "Todo item not found" });
  }
});

app.listen(8080, () => {
  console.log("✅ Server is running on port 8080");
});
