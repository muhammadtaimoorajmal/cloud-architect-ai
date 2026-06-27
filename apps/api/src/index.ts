import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

import projectsRouter from './routes/projects.js';
import diagramsRouter from './routes/diagrams.js';
import aiRouter from './routes/ai.js';
import iacRouter from './routes/iac.js';

app.use(cors());
app.use(express.json());

app.use('/api/projects', projectsRouter);
app.use('/api/diagrams', diagramsRouter);
app.use('/api/ai', aiRouter);
app.use('/api/iac', iacRouter);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'cloud-architect-ai-api' });
});

app.listen(port, () => {
  console.log(`[server]: API Server is running at http://localhost:${port}`);
});
