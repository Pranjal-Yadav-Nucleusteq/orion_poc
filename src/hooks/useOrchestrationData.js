import { useMemo } from "react";
import { MarkerType } from "reactflow";
import { calculateHighlightedElements } from "../utils/graphUtils";

const useOrchestrationData = (
  selectedNodeId,
  baseNodes,
  baseEdges,
  executionStates,
) => {
  const { highlightedNodes, highlightedEdges } = useMemo(() => {
    return calculateHighlightedElements(selectedNodeId, baseEdges);
  }, [selectedNodeId, baseEdges]);
  const nodes = useMemo(() => {
    return baseNodes.map((node) => ({
      ...node,
      data: {
        ...node.data,
        executionState: executionStates[node.id],
        highlighted: selectedNodeId ? highlightedNodes.has(node.id) : false,
        muted: selectedNodeId ? !highlightedNodes.has(node.id) : false,
      },
    }));
  }, [baseNodes, executionStates, highlightedNodes, selectedNodeId]);


  const edges = useMemo(() => {
    return baseEdges.map((edge) => {
      const isHighlighted = selectedNodeId
        ? highlightedEdges.has(edge.id)
        : false;
      const isMuted = selectedNodeId ? !highlightedEdges.has(edge.id) : false;

      return {
        ...edge,
        type: "default",
        animated: isHighlighted,
        style: {
          stroke: isHighlighted ? "#3b82f6" : "#a5b4fc",
          strokeWidth: isHighlighted ? 3 : 2,
          opacity: isMuted ? 0.1 : 1,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: isHighlighted ? "#3b82f6" : "#a5b4fc",
        },
      };
    });
  }, [baseEdges, selectedNodeId, highlightedEdges]);
  return { nodes, edges };
};

export default useOrchestrationData;
