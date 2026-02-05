import React from "react";
import { Handle, Position } from "reactflow";

const DependencyExplorerNode = ({ data, selected }) => {
  const isHighlighted = data.highlighted;
  const isMuted = data.muted;

  return (
    <div
      className={`
      px-5 py-3 rounded-xl text-white text-center text-sm font-medium whitespace-pre-line
      min-w-[100px] transition-all duration-200 relative
      bg-gradient-to-br from-indigo-500 to-purple-600
      ${isMuted ? "opacity-20" : "opacity-100"}
      ${isHighlighted ? " from-blue-500 to-purple-500" : ""}
      ${isHighlighted || selected ? "shadow-[0_6px_20px_rgba(59,130,246,0.6),0_0_0_4px_rgba(147,197,253,0.5)]" : "shadow-[0_4px_12px_rgba(102,126,234,0.4)]"}
    `}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="w-2 h-2 bg-white"
      />

      {/* Outgoing */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-2 h-2 bg-white"
      />
      {data.label}
    </div>
  );
};

export default DependencyExplorerNode;
