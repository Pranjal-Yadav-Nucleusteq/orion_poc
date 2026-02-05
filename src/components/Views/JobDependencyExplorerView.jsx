import React, { useCallback, useEffect, useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  useEdgesState,
  useNodesState,
} from "reactflow";
import DependencyExplorerNode from "../Nodes/DependencyNodes";
import { X } from "lucide-react";
import toast from "react-hot-toast";

const edgeOptions = {
  style: {
    strokeWidth: 2,
    stroke: "#9ca3af",
  },
};

const JobDependencyExplorerView = ({
  nodes,
  edges,
  onNodeClick,
  addNode,
  setAddNode,
  setBaseEdges,

}) => {
  const [displayNodes, setDisplayNodes, onNodesChange] = useNodesState(nodes);
  const [displayEdges, setDisplayEdges, onEdgesChange] = useEdgesState(edges);
  const [sourceId, setSourceId] = useState();
  const [targetId, setTargetId] = useState();

  useEffect(() => {
    setDisplayNodes(nodes);
    setDisplayEdges(edges);
  }, [nodes, edges, setDisplayNodes, setDisplayEdges]);

  const nodeTypes = useMemo(
    () => ({
      custom: DependencyExplorerNode,
    }),
    [],
  );

  const handleClose = () => {
    setAddNode(false);
  };

  const handleAddEdge = useCallback(() => {
    if (!sourceId || !targetId) {
      toast.error("Please select both a source and a target node.");
      return;
    }


    // Prevent adding self-loop or duplicate edges
    if (sourceId === targetId) {
      toast.error("Source and target cannot be the same node.");
      return;
    }
    const edgeExists = displayEdges.some(
      (e) => e.source === sourceId && e.target === targetId,
    );
    if (edgeExists) {
      toast.error("Edge already exists.");
      return;
    }

    const newEdge = {
      id: `${sourceId}-${targetId}-${Date.now()}`, // unique edge id
      source: sourceId,
      target: targetId,
      animated: true, 
      style: { stroke: "#9ca3af", strokeWidth: 2 },
    };

    setBaseEdges((eds)=> [...eds, newEdge])

    setSourceId("");
    setTargetId("");
    toast.success("Dependency added successfully!")
  }, [sourceId, targetId, displayEdges, setBaseEdges]);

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
          defaultEdgeOptions={edgeOptions}
          nodesDraggable={true}
          proOptions={{ hideAttribution: true }}
        >
          {addNode && (

            <div className="absolute top-6 left-4 z-10 bg-white rounded-xl shadow-lg border border-gray-200 p-3 flex gap-3 items-center">
              <button
                onClick={handleClose}
                className="absolute p-0 -top-3 -right-3 bg-white border border-gray-300 w-5 h-5 rounded-xl flex items-center justify-center text-gray-500 hover:text-gray-700 shadow"
              >
                <X size={14} color="#000" />
              </button>

              <select
                className="border rounded-xl px-3 py-2 text-sm"
                value={sourceId}
                onChange={(e) => setSourceId(e.target.value)}
              >
                <option value="">Source node</option>
                {displayNodes.map((node) => (
                  <option key={node.id} value={node.id}>
                    {node.data.label}
                  </option>
                ))}
              </select>

              <select
                className="border rounded-xl px-3 py-2 text-sm"
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
              >
                <option value="">Target node</option>
                {displayNodes.map((node) => (
                  <option key={node.id} value={node.id}>
                    {node.data.label}
                  </option>
                ))}
              </select>

              <button
                onClick={handleAddEdge}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700"
              >
                Add Dependency
              </button>
            </div>
          )}
          <Background color="#9a9b9c" gap={16} size={1} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
};

export default JobDependencyExplorerView;
