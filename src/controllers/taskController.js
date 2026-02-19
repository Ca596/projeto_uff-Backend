import * as service from "../service/taskService.js";

export async function create(req, res) {
  try {
    const { title, description } = req.body;
    await service.createTask(req.userId, title, description);
    res.status(201).json({ message: "Tarefa criada" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function list(req, res) {
  const tasks = await service.getTasks(req.userId);
  res.json(tasks);
}

export async function update(req, res) {
  try {
    await service.updateTask(req.userId, req.params.id, req.body);
    res.json({ message: "Atualizada" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function remove(req, res) {
  await service.deleteTask(req.userId, req.params.id);
  res.json({ message: "Deletada" });
}
