import { Router } from 'express';

const router = Router();

// Mock Diagram to Terraform IaC generation
router.post('/generate', async (req, res) => {
  const { nodes, edges } = req.body;
  if (!nodes || !Array.isArray(nodes)) {
    return res.status(400).json({ error: 'Nodes array is required' });
  }

  try {
    let mockTerraform = `
# Generated Terraform Code
provider "aws" {
  region = "us-east-1"
}
`;

    nodes.forEach((node, index) => {
      const label = node.data?.label || 'Resource';
      if (label.toLowerCase().includes('server') || label.toLowerCase().includes('ec2')) {
        mockTerraform += `
resource "aws_instance" "server_${index}" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"
  tags = {
    Name = "${label}"
  }
}
`;
      } else if (label.toLowerCase().includes('database') || label.toLowerCase().includes('rds')) {
        mockTerraform += `
resource "aws_db_instance" "database_${index}" {
  allocated_storage    = 20
  engine               = "postgres"
  instance_class       = "db.t3.micro"
  identifier           = "db-${index}"
  username             = "admin"
  password             = "supersecret"
  skip_final_snapshot  = true
}
`;
      } else {
         mockTerraform += `
# Generic Resource: ${label}
resource "aws_resource" "generic_${index}" {
  name = "${label}"
}
`;
      }
    });

    res.json({
      message: 'IaC generated successfully',
      code: mockTerraform,
      type: 'terraform'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate IaC' });
  }
});

export default router;
