<div align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Express.js-404D59?style=for-the-badge" alt="Express.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/Terraform-7B42BC?style=for-the-badge&logo=terraform&logoColor=white" alt="Terraform" />
  
  <br />
  <br />
  <h1>🚀 Cloud Architect AI</h1>
  <p><strong>Intelligent Multi-Cloud Architecture Diagramming & Infrastructure-as-Code Generator</strong></p>
  
  <p>
    <a href="https://github.com/muhammadtaimoorajmal">Muhammad Taimoor Ajmal</a> • 
    <a href="https://www.linkedin.com/in/muhammadtaimoorajmal/">LinkedIn</a>
  </p>
</div>

---

## 🌟 Overview

**Cloud Architect AI** is an advanced, AI-driven visual diagramming and Infrastructure-as-Code (IaC) generation platform. Designed for Cloud Architects, DevOps Engineers, and IT Consultants, this tool bridges the gap between conceptual architecture design and deployment-ready code.

Instead of manually drawing diagrams and then separately coding the Terraform files, **Cloud Architect AI** lets you generate both simultaneously. Describe your ideal infrastructure using Natural Language, interact with the generated React Flow canvas, and instantly export production-ready AWS Terraform HCL code.

## ✨ Key Features

- 🧠 **AI-Powered Generation**: Describe your architecture in plain English (e.g., *"A scalable web server with a PostgreSQL RDS backend"*) and instantly generate visual nodes.
- 🎨 **Interactive Diagram Canvas**: Built with **React Flow**, drag and drop your cloud resources (Compute, Networking, Databases) visually.
- ⚡ **Instant Terraform Export**: Click "Generate IaC" to automatically translate your visual canvas into fully functional Terraform code.
- 🏎️ **Next.js 15 & Turbopack**: Blazing fast frontend leveraging the latest Next.js App Router and Turbopack.
- 💅 **Tailwind CSS v4**: Beautiful, premium dark-mode UI with cutting-edge CSS compilation.
- 🛠️ **Monorepo Architecture**: Cleanly structured using **Turborepo**, sharing configurations across the Express.js API and Next.js frontend.

## 🏗️ Architecture & Tech Stack

This project is built as a robust **Fullstack Monorepo**:

### Frontend (`apps/web`)
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Canvas**: React Flow (`@xyflow/react`)
- **Icons**: Lucide React

### Backend (`apps/api`)
- **Framework**: Express.js (Native ESM)
- **Database ORM**: Prisma
- **Database**: SQLite (Dev) / PostgreSQL (Prod Ready)
- **Language**: TypeScript

## 🚀 Getting Started

### Prerequisites
- Node.js (v20+)
- npm / pnpm / yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/muhammadtaimoorajmal/cloud-architect-ai.git
   cd cloud-architect-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Database Setup:**
   Initialize the Prisma SQLite database.
   ```bash
   cd apps/api
   npx prisma db push
   cd ../..
   ```

4. **Run the Development Server:**
   Start the Turborepo dev runner to boot both the Frontend and Backend simultaneously.
   ```bash
   npm run dev
   ```

5. **Open the Application:**
   Navigate to `http://localhost:3000` in your browser.

## 💡 Usage Guide

1. **Generate with AI**: On the left sidebar, enter a prompt describing the infrastructure you want to build.
2. **Review the Diagram**: Watch the interactive React Flow canvas populate with your resources.
3. **Generate IaC**: Click the green "Generate IaC" button at the top right of the canvas.
4. **Copy Code**: A modal will present your generated Terraform code, ready to be deployed to your AWS account!

## 🤝 Built with ❤️
This project was proudly designed and developed by **Muhammad Taimoor Ajmal**.
Feel free to reach out and connect!

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/muhammadtaimoorajmal/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/muhammadtaimoorajmal)
