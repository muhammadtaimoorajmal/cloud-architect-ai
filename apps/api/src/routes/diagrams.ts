import { Router } from 'express';
import { prisma } from '../prisma.js';

const router = Router();

// GET all diagrams
router.get('/', async (req, res) => {
  try {
    const diagrams = await prisma.diagram.findMany();
    res.json(diagrams);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch diagrams' });
  }
});

// GET a single diagram by ID
router.get('/:id', async (req, res) => {
  try {
    const diagram = await prisma.diagram.findUnique({
      where: { id: req.params.id },
      include: { resources: true },
    });
    if (!diagram) {
      return res.status(404).json({ error: 'Diagram not found' });
    }
    res.json(diagram);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch diagram' });
  }
});

// POST a new diagram
router.post('/', async (req, res) => {
  const { title, projectId, data } = req.body;
  try {
    const diagram = await prisma.diagram.create({
      data: {
        title,
        projectId,
        data: data || {},
      },
    });
    res.status(201).json(diagram);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create diagram' });
  }
});

// PUT (update) a diagram
router.put('/:id', async (req, res) => {
  const { title, data } = req.body;
  try {
    const diagram = await prisma.diagram.update({
      where: { id: req.params.id },
      data: { title, data },
    });
    res.json(diagram);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update diagram' });
  }
});

// DELETE a diagram
router.delete('/:id', async (req, res) => {
  try {
    await prisma.diagram.delete({
      where: { id: req.params.id },
    });
    res.json({ message: 'Diagram deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete diagram' });
  }
});

export default router;
