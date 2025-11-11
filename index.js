require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// CRUD Tasks
app.post('/tasks', async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: 'title es requerido' });
    const task = await prisma.task.create({ data: { title } });
    res.status(201).json(task);
  } catch (e) { res.status(500).json({ error: 'Error creando tarea' }); }
});

app.get('/tasks', async (_req, res) => {
  const tasks = await prisma.task.findMany({ orderBy: { id: 'desc' } });
  res.json(tasks);
});

app.get('/tasks/:id', async (req, res) => {
  const id = Number(req.params.id);
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) return res.status(404).json({ error: 'No encontrada' });
  res.json(task);
});

app.put('/tasks/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { title, done } = req.body;
  try {
    const task = await prisma.task.update({ where: { id }, data: { title, done } });
    res.json(task);
  } catch { res.status(404).json({ error: 'No encontrada' }); }
});

app.delete('/tasks/:id', async (req, res) => {
  const id = Number(req.params.id);
  try { await prisma.task.delete({ where: { id } }); res.status(204).send(); }
  catch { res.status(404).json({ error: 'No encontrada' }); }
});

app.listen(PORT, () => console.log(`✅ Servidor corriendo en http://localhost:${PORT}`));
