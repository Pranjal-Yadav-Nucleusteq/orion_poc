import React, { useMemo } from 'react'
import { calculateHighlightedElements } from '../utils/graphUtils';
import { MarkerType } from 'reactflow';

const useGraphHighlighting = (selectedNodeId, baseNodes, baseEdges, executionStates, isOrchestrationView) => {
  const { highlightedNodes, highlightedEdges } = useMemo(() => {
    return calculateHighlightedElements(selectedNodeId, baseEdges);
  }, [selectedNodeId, baseEdges]);

  const nodes = useMemo(() => {
    return baseNodes.map(node => ({
      ...node,
      data: {
        ...node.data,
        highlighted: selectedNodeId ? highlightedNodes.has(node.id) : false,
        muted: selectedNodeId ? !highlightedNodes.has(node.id) : false,
        executionState: isOrchestrationView ? executionStates[node.id] : null,
      }
    }));
  }, [baseNodes, selectedNodeId, highlightedNodes, executionStates, isOrchestrationView]);

  const edges = useMemo(() => {
    return baseEdges.map(edge => {
      const isHighlighted = selectedNodeId ? highlightedEdges.has(edge.id) : false;
      const isMuted = selectedNodeId ? !highlightedEdges.has(edge.id) : false;
      
      const sourceState = executionStates[edge.source];
      const targetState = executionStates[edge.target];
      
      let edgeColor = '#a5b4fc';
      if (isOrchestrationView) {
        if (sourceState === 'success' && targetState === 'success') {
          edgeColor = '#10b981';
        } else if (sourceState === 'success' && targetState === 'running') {
          edgeColor = '#f59e0b';
        } else if (sourceState === 'running' || targetState === 'running') {
          edgeColor = '#f59e0b';
        } else if (sourceState === 'error' || targetState === 'error') {
          edgeColor = '#fca5a5';
        }
      } else if (isHighlighted) {
        edgeColor = '#3b82f6';
      }
      
      return {
        ...edge,
        type: 'default',
        animated: isHighlighted || (isOrchestrationView && (sourceState === 'running' || targetState === 'running')),
        style: { 
          stroke: edgeColor, 
          strokeWidth: isHighlighted ? 3 : 2,
          opacity: isMuted ? 0.1 : 1,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: edgeColor,
        },
      };
    });
  }, [baseEdges, selectedNodeId, highlightedEdges, executionStates, isOrchestrationView]);

  return { nodes, edges };
};


export default useGraphHighlighting