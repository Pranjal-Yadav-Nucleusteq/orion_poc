import { useEffect, useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  useEdgesState,
  useNodesState,
} from "reactflow";
import OrchestrationNode from "../Nodes/OrchestrationNode";
import ErrorSidePanel from "../ErrorPanel";

const LiveDAGOrchestrationView = ({ nodes, edges, onNodeClick }) => {
  const [activeErrorNode, setActiveErrorNode] = useState(null);
  const enhancedNodes = useMemo(
    () =>
      nodes.map((node) => ({
        ...node,
        data: {
          ...node.data,
          onShowError: () => setActiveErrorNode(node),
        },
      })),
    [nodes],
  );

  const [displayNodes, setDisplayNodes, onNodesChange] =
    useNodesState(enhancedNodes);
  const [displayEdges, setDisplayEdges, onEdgesChange] = useEdgesState(edges);

  useEffect(() => {
    setDisplayNodes(enhancedNodes);
    setDisplayEdges(edges);
  }, [nodes, edges, setDisplayNodes, setDisplayEdges, enhancedNodes]);

  const nodeTypes = useMemo(
    () => ({
      custom: OrchestrationNode,
    }),
    [],
  );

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
          nodesDraggable={true}
        >
          <Background color="#9a9b9c" gap={16} size={1} />
          <Controls />
        </ReactFlow>
      </div>
      <ErrorSidePanel
        showSidePanel={!!activeErrorNode}
        onClose={() => setActiveErrorNode(null)}
      />
    </div>
  );
};

export default LiveDAGOrchestrationView;
