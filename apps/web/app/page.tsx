"use client";

import React, { useState, useCallback } from 'react';
import { ReactFlow, Background, Controls, MiniMap, useNodesState, useEdgesState, addEdge, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Database, Globe, Server, Settings, Plus, Sparkles, Code } from 'lucide-react';

const initialNodes = [
  { id: '1', position: { x: 250, y: 100 }, data: { label: 'Web Server (EC2)' }, style: { background: '#3b82f6', color: '#fff', borderRadius: '8px', padding: '10px' } },
];
const initialEdges: Edge[] = [];

export default function Workspace() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [terraformCode, setTerraformCode] = useState('');
  const [showModal, setShowModal] = useState(false);

  const onConnect = useCallback((params: any) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const handleGenerateDiagram = async () => {
    if (!prompt) return;
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:4000/api/ai/generate-diagram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      if (data.data) {
        setNodes(data.data.nodes || []);
        setEdges(data.data.edges || []);
      }
    } catch (error) {
      console.error('Error generating diagram:', error);
    }
    setIsLoading(false);
  };

  const handleGenerateIaC = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:4000/api/iac/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges })
      });
      const data = await response.json();
      if (data.code) {
        setTerraformCode(data.code);
        setShowModal(true);
      }
    } catch (error) {
      console.error('Error generating IaC:', error);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex h-screen w-full bg-neutral-950 text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-neutral-800 bg-neutral-900 flex flex-col shadow-xl z-10">
        <div className="p-6 border-b border-neutral-800">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Architect AI
          </h1>
          <p className="text-xs text-neutral-400 mt-1">Cloud Infrastructure Design</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">AI Generator</h2>
            <div className="space-y-2">
              <textarea 
                className="w-full bg-neutral-800 text-sm p-3 rounded-lg border border-neutral-700 focus:border-blue-500 outline-none resize-none h-24"
                placeholder="Describe your architecture... e.g., 'A web server connected to a Postgres database'"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button 
                onClick={handleGenerateDiagram}
                disabled={isLoading}
                className="flex items-center justify-center w-full p-2 text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-lg transition-colors shadow-lg shadow-purple-500/20 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 mr-2" /> 
                {isLoading ? 'Generating...' : 'Generate Architecture'}
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Resources</h2>
            <div className="space-y-2">
              <button className="flex items-center w-full p-2 text-sm text-neutral-300 hover:bg-neutral-800 rounded-lg transition-colors">
                <Server className="w-4 h-4 mr-3 text-blue-400" /> Compute
              </button>
              <button className="flex items-center w-full p-2 text-sm text-neutral-300 hover:bg-neutral-800 rounded-lg transition-colors">
                <Database className="w-4 h-4 mr-3 text-green-400" /> Database
              </button>
              <button className="flex items-center w-full p-2 text-sm text-neutral-300 hover:bg-neutral-800 rounded-lg transition-colors">
                <Globe className="w-4 h-4 mr-3 text-purple-400" /> Networking
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-neutral-800 flex flex-col gap-3">
           <button className="flex items-center w-full p-2 text-sm text-neutral-300 hover:bg-neutral-800 rounded-lg transition-colors">
             <Settings className="w-4 h-4 mr-3" /> Settings
           </button>
           <div className="mt-2 text-center text-xs text-neutral-500 flex flex-col items-center gap-1">
             <p>Built with ❤️ by <strong>Muhammad Taimoor Ajmal</strong></p>
             <div className="flex gap-3 mt-1">
               <a href="https://github.com/muhammadtaimoorajmal" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">GitHub</a>
               <a href="https://www.linkedin.com/in/muhammadtaimoorajmal/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">LinkedIn</a>
             </div>
           </div>
        </div>
      </aside>

      {/* Main Canvas Area */}
      <main className="flex-1 relative bg-neutral-950 flex flex-col">
        {/* Top Navbar */}
        <header className="h-14 border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-md flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
             <span className="font-medium text-neutral-200">Main Architecture</span>
             <span className="px-2 py-0.5 rounded text-xs bg-green-500/10 text-green-400 border border-green-500/20">Saved</span>
          </div>
          <div className="flex items-center gap-3">
             <button 
               onClick={handleGenerateIaC}
               disabled={isLoading}
               className="flex items-center px-4 py-1.5 text-sm font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-md transition-colors shadow-lg shadow-emerald-500/20 disabled:opacity-50"
             >
               <Code className="w-4 h-4 mr-2" />
               Generate IaC
             </button>
          </div>
        </header>

        {/* React Flow Canvas */}
        <div className="flex-1 w-full h-full relative">
          <div className="absolute inset-0">
            <ReactFlow 
              nodes={nodes} 
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              fitView
              className="bg-neutral-950"
              colorMode="dark"
            >
              <Background color="#333" gap={16} />
              <Controls className="bg-neutral-800 border-neutral-700 fill-white" />
              <MiniMap 
                nodeColor={(node: any) => {
                  return node.style?.background || '#555';
                }} 
                className="bg-neutral-900 border border-neutral-800"
                maskColor="rgba(0,0,0,0.5)"
              />
            </ReactFlow>
          </div>
        </div>
      </main>

      {/* Terraform Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-neutral-800">
              <h3 className="font-semibold text-lg flex items-center"><Code className="w-5 h-5 mr-2 text-emerald-400" /> Terraform Output</h3>
              <button onClick={() => setShowModal(false)} className="text-neutral-400 hover:text-white transition-colors">
                ✕
              </button>
            </div>
            <div className="p-4 bg-neutral-950 overflow-y-auto max-h-[60vh]">
              <pre className="text-sm text-emerald-400 font-mono whitespace-pre-wrap">
                {terraformCode}
              </pre>
            </div>
            <div className="p-4 border-t border-neutral-800 flex justify-end">
               <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm transition-colors">
                 Close
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
