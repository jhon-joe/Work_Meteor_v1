"use client";

import { useCallback } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  addEdge,
  useNodesState,
  useEdgesState,
  type OnConnect,
  type Node,
  type Edge,
  type NodeTypes,
  type DefaultEdgeOptions,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { GenNode } from "./gen-node";

const initialNodes: Node[] = [
  {
    id: "1",
    type: "input",
    data: { label: "Start Node" },
    position: { x: 100, y: 100 },
  },
  {
    id: "2",
    type: "genNode",
    data: {},
    position: { x: 400, y: 100 },
  },
  {
    id: "3",
    type: "output",
    data: { label: "End Node" },
    position: { x: 750, y: 100 },
  },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2" },
  { id: "e2-3", source: "2", target: "3" },
];

const nodeTypes: NodeTypes = {
  genNode: GenNode,
};

const defaultEdgeOptions: DefaultEdgeOptions = {
  animated: true,
  style: {
    stroke: "#f97316",
    strokeWidth: 2,
    filter: "drop-shadow(0 0 3px #f97316)",
  },
};

export function FlowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect: OnConnect = useCallback(
    (connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  return (
    <div className="relative w-full h-full bg-[#050505]">
      {/* Radial Gradient Vignette Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] pointer-events-none z-0" />

      {/* React Flow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        colorMode="dark"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1.5}
          color="#1e293b"
        />
        <Controls
          position="bottom-left"
          className="!bg-black/90 !border-white/10 !rounded-sm !shadow-lg [&>button]:!bg-black/90 [&>button]:!border-white/10 [&>button]:!text-slate-400 [&>button:hover]:!bg-white/5"
        />
        <MiniMap
          position="bottom-right"
          nodeColor="#f97316"
          maskColor="rgba(5, 5, 5, 0.8)"
          className="!bg-black/90 !border-white/10 !rounded-sm !shadow-lg"
        />
      </ReactFlow>
    </div>
  );
}
