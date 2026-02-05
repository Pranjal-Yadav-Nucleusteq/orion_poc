import React from "react";
import { Handle, Position } from "reactflow";
import Loader from "../../assets/gifs/job_loading.gif";
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Info,
  InfoIcon,
} from "lucide-react";
import ErrorSidePanel from "../ErrorPanel";

const OrchestrationNode = ({ data, selected }) => {
  const isHighlighted = data.highlighted;
  const isMuted = data.muted;
  const executionState = data.executionState;

  const getNodeClasses = () => {
    if (executionState === "success") {
      return "bg-gradient-to-br from-green-500 to-green-600";
    } else if (executionState === "running") {
      return "bg-gradient-to-br from-amber-500 to-amber-600";
    } else if (executionState === "error") {
      return "bg-gradient-to-br from-red-500 to-red-600";
    } else if (executionState === "pending") {
      return "bg-gradient-to-br from-gray-400 to-gray-500";
    }
    return "bg-gradient-to-br from-indigo-500 to-purple-600";
  };

  const showCheckmark = executionState === "success";
  const showError = executionState === "error";

  return (
    <div
      className={`
      px-5 py-3 rounded-xl text-white text-center text-sm font-medium whitespace-pre-line
      min-w-[100px] transition-all duration-200 group relative
      ${getNodeClasses()}
      ${isMuted ? "opacity-20" : "opacity-100"}
      ${isHighlighted ? "scale-105" : "scale-100"}
      ${isHighlighted || selected ? "shadow-[0_6px_20px_rgba(59,130,246,0.6),0_0_0_4px_rgba(147,197,253,0.5)]" : "shadow-[0_4px_12px_rgba(102,126,234,0.4)]"}
    `}
    >
      {executionState === "running" && (
        <div className="absolute inset-0 rounded-xl bg-white/15 pointer-events-none" />
      )}

      {showCheckmark && (
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-white flex items-center justify-center text-xs">
          ✓
        </div>
      )}
      {showError && (
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 border-2 border-white flex items-center justify-center text-xs">
          ✕
        </div>
      )}
      {executionState === "running" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <img className="h-8 w-8" src={Loader} />
        </div>
      )}
      {data.label === "Aggregate\nMetrics" && executionState === "error" && (
        <div
          className="absolute -top-14 left-1/2 -translate-x-1/2
               opacity-0 group-hover:opacity-100
               transition-all duration-200 ease-out
               bg-zinc-900 text-white text-xs
               px-3 py-2 rounded-lg shadow-xl
               z-50 w-[240px] pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 mt-[1px]" />

            <div className="flex-1">
              <div className="font-medium text-white">
                Aggregate metrics failed
              </div>
              <div className="text-[11px] text-white/70">
                Job execution error
              </div>
            </div>
            <button
              // onClick={() => setShowDetails((prev) => !prev)}
              onClick={(e) => {
                e.stopPropagation();
                data.onShowError(); // 🔥 lift-up call
              }}
              className="flex items-center justify-center w-5 h-5 rounded-full text-slate-600 hover:bg-white/15 o-0 hover:text-white transition"
              title="View details"
            >
            </button>
          </div>
        </div>
      )}

      {data.label}
      <Handle
        type="target"
        position={Position.Left}
        className="w-2 h-2 bg-white"
      />

      <Handle
        type="source"
        position={Position.Right}
        className="w-2 h-2 bg-white"
      />
    </div>
  );
};

export default OrchestrationNode;
