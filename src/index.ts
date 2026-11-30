import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Definimos la interfaz del dato (esto es la esencia de TypeScript)
interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
}

// Base de datos simulada en memoria
let tareas: Tarea[] = [
  { id: 1, titulo: 'Configurar Docker con TypeScript', completada: true },
  { id: 2, titulo: 'Conectar Frontend con la API', completada: false }
];

// GET: Obtener todas las tareas
app.get('/api/tareas', (_req: Request, res: Response) => {
  res.json(tareas);
});

// POST: Crear una nueva tarea
app.post('/api/tareas', (req: Request, res: Response) => {
  const { titulo } = req.body as { titulo?: string };

  if (!titulo || titulo.trim() === '') {
    res.status(400).json({ error: 'El título es obligatorio' });
    return;
  }

  const nuevaTarea: Tarea = {
    id: Date.now(),
    titulo: titulo.trim(),
    completada: false
  };

  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});