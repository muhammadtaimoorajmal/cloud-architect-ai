import { Router } from 'express';

const router = Router();

// Mock Natural Language to Diagram generation
router.post('/generate-diagram', (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  // Mock response mapping NL to a basic diagram layout
  const mockNodes = [
    { id: '1', position: { x: 250, y: 100 }, data: { label: 'Generated Web Server' }, style: { background: '#3b82f6', color: '#fff', borderRadius: '8px', padding: '10px' } },
    { id: '2', position: { x: 250, y: 250 }, data: { label: 'Generated Database' }, style: { background: '#10b981', color: '#fff', borderRadius: '8px', padding: '10px' } },
  ];
  const mockEdges = [{ id: 'e1-2', source: '1', target: '2' }];

  res.json({
    message: 'Diagram generated successfully',
    data: { nodes: mockNodes, edges: mockEdges }
  });
});

export default router;
