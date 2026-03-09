const express = require("express");
const { PrismaClient } = require("../generated/prisma"); 
const prisma = new PrismaClient();
const app = express();
app.use(express.json());

// ====== Users ======
app.post("/users", async (req, res) => {
  const { name, email, password } = req.body;
  const user = await prisma.user.create({ data: { name, email, password } });
  res.json(user);
});

// ====== Boards ======
app.post("/boards", async (req, res) => {
  const { title } = req.body;
  const board = await prisma.board.create({ data: { title } });
  res.json(board);
});

// ====== Tasks ======
app.post("/tasks", async (req, res) => {
  const { title, description, status, boardId, userId } = req.body;
  const task = await prisma.task.create({
    data: { title, description, status, boardId, userId }
  });
  res.json(task);
});

// ====== Получить все задачи ======
app.get("/tasks", async (req, res) => {
  const tasks = await prisma.task.findMany({ include: { board: true, user: true } });
  res.json(tasks);
});

// ====== Запуск сервера ======
app.listen(3000, () => console.log("Server running on http://localhost:3000"));