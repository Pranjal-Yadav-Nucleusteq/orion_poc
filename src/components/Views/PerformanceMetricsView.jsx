import React, { useEffect, useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useEdgesState,
  useNodesState,
} from "reactflow";
import PerformanceMetricsNode from "../Nodes/PerformanceMetricNode";
import { generateSLAData } from "../../data/jobsData";

const PerformanceMetricsView = ({ nodes, edges, onNodeClick }) => {
  const [displayNodes, setDisplayNodes, onNodesChange] = useNodesState(nodes);
  const [displayEdges, setDisplayEdges, onEdgesChange] = useEdgesState(edges);

  useEffect(() => {
    setDisplayNodes(nodes);
    setDisplayEdges(edges);
  }, [nodes, edges, setDisplayNodes, setDisplayEdges]);

  const nodeTypes = useMemo(
    () => ({
      custom: PerformanceMetricsNode,
    }),
    [],
  );

  const slaData = generateSLAData();

  console.log("SLA data", slaData);

  return (
    <div className="flex-1 relative h-full w-full  p-6 bg-gray-50">
      <div className="w-full h-full bg-white rounded-xl shadow-lg border border-gray-200">
        <ReactFlow
          nodes={displayNodes}
          edges={displayEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          onPaneClick={() => {
            // Deselect node on background click
            onNodeClick(null, { id: null, data: { label: "" } });
          }}
          nodeTypes={nodeTypes}
          fitView
          minZoom={0.5}
          maxZoom={1.5}
          defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#9a9b9c" gap={16} size={1} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
};

export default PerformanceMetricsView;
