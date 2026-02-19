import { db } from "../config/db.js";

export async function createTask(userId, title, description) {
  await db.query(
    "INSERT INTO tasks (title,description,user_id) VALUES (?,?,?)",
    [title, description, userId]
  );
}

export async function getTasks(userId) {
  const [rows] = await db.query(
    "SELECT * FROM tasks WHERE user_id = ?",
    [userId]
  );
  return rows;
}

export async function updateTask(userId, taskId, data) {
  await db.query(
    `UPDATE tasks 
     SET title=?, description=?, status=? 
     WHERE id=? AND user_id=?`,
    [data.title, data.description, data.status, taskId, userId]
  );
}

export async function deleteTask(userId, taskId) {
  await db.query(
    "DELETE FROM tasks WHERE id=? AND user_id=?",
    [taskId, userId]
  );
}
