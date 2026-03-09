const { PrismaClient } = require("../generated/prisma");
const prisma = new PrismaClient();

async function main() {
  console.log("=== Project Boards API ===");

  // CREATE USER
  const user = await prisma.user.create({
    data: { name: "Alice", email: "alice@example.com", password: "123456" }
  });
  console.log("User created:", user);

  // CREATE BOARD
  const board = await prisma.board.create({
    data: { title: "My First Board" }
  });
  console.log("Board created:", board);

  // CREATE TASK
  const task = await prisma.task.create({
    data: {
      title: "Setup Prisma",
      description: "Install and configure Prisma ORM",
      status: "todo",
      boardId: board.id,
      userId: user.id
    }
  });
  console.log("Task created:", task);

  // READ TASKS
  const tasks = await prisma.task.findMany({ include: { board: true, user: true } });
  console.log("All tasks:", tasks);

  // UPDATE TASK
  const updatedTask = await prisma.task.update({
    where: { id: task.id },
    data: { status: "in_progress" }
  });
  console.log("Updated task:", updatedTask);

  // DELETE TASK
  await prisma.task.delete({ where: { id: task.id } });
  console.log("Task deleted");

  const tasksAfterDelete = await prisma.task.findMany();
  console.log("Tasks after deletion:", tasksAfterDelete);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());