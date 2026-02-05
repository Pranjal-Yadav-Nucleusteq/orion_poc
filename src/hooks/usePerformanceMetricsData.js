import React, { useMemo } from "react";
import { MarkerType } from "reactflow";
// import { slaData } from "../data/jobsData";
import { calculateHighlightedElements } from "../utils/graphUtils";
import { generateSLAData } from "../data/jobsData";

const usePerformanceMetricsData = (
  baseNodes,
  baseEdges,
  executionStates,
  selectedNodeId,
) => {
  const slaData = useMemo(() => generateSLAData(), []);
  const { highlightedNodes, highlightedEdges } = useMemo(() => {
    return calculateHighlightedElements(selectedNodeId, baseEdges);
  }, [selectedNodeId, baseEdges]);
  const nodes = useMemo(() => {
    return baseNodes.map((node) => ({
      ...node,
      data: {
        ...node.data,
        executionState: executionStates[node.id],
        slaInfo: slaData[node.id],
        highlighted: selectedNodeId ? highlightedNodes.has(node.id) : false,
        muted: selectedNodeId ? !highlightedNodes.has(node.id) : false,
      },
    }));
  }, [baseNodes, executionStates, highlightedNodes, selectedNodeId, slaData]);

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
  }, [baseEdges, highlightedEdges, selectedNodeId]);

  return { nodes, edges };
};

export default usePerformanceMetricsData;
