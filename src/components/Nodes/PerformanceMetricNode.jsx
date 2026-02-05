import React, { useState } from "react";
import { Handle, Position } from "reactflow";
import { formatTime } from "../../utils/formatTimeUtil";

const PerformanceMetricsNode = ({ data, selected }) => {
  const [hovered, setHovered] = useState(false);
  const isHighlighted = data.highlighted;
  const isMuted = data.muted;
  const slaInfo = data.slaInfo;

  const getNodeClasses = () => {
    if (slaInfo?.slaBreach) {
      if (slaInfo?.breachDuration + slaInfo?.parentDelayTime < 30) {
        return `
        bg-[#FFF9C4] text-[#7A6F1F] 
        border-2 border-[#F7E46D]
      `;
      }

      return `
        bg-[#F9D6D5] text-[#7A1F1F]
        border-2 border-[#E07A7A]
      `;
    } else {
      return `
        bg-[#DFF5E1] text-[#1F4D2E]
        border-2 border-[#7BC47F]
      `;
    }
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        px-5 py-3 rounded-xl text-center text-sm font-medium whitespace-pre-line
        min-w-[100px] transition-all duration-200 relative
        ${getNodeClasses()}
        ${isMuted ? "opacity-20" : "opacity-100"}
        ${
          isHighlighted || selected
            ? "shadow-[0_0_0_4px_rgba(0,0,0,0.08)]"
            : "shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
        }
      `}
    >
      {hovered && slaInfo?.slaBreach && (
        <div
          className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full
                  bg-[#1f2933] text-white text-xs
                  px-3 py-2 rounded-lg shadow-xl z-10
                  w-64"
        >
          <div className="space-y-1">
            <div className="flex justify-between gap-2">
              <span className="text-gray-300">Start Time</span>
              <span className="font-medium">
                {formatTime(slaInfo?.startTime)}
              </span>
            </div>

            <div className="flex justify-between gap-2">
              <span className="text-gray-300">End Time</span>
              <span className="font-medium">
                {formatTime(slaInfo?.actualEndTime)}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-gray-300">Expected End Time</span>
              <span className="font-medium">
                {formatTime(slaInfo?.expectedEndTime)}
              </span>
            </div>

            <div className="flex justify-between gap-2">
              <span className="text-gray-300">Upstream Delay</span>
              <span className="font-medium">
                {slaInfo?.parentDelayTime} Minutes
              </span>
            </div>

            <div className="border-t border-gray-600 pt-1 mt-1 flex justify-between gap-2">
              <span className="text-red-300">Breach</span>
              <span className="font-semibold text-red-400">
                {slaInfo?.breachDuration + slaInfo?.parentDelayTime} Minutes
              </span>
            </div>
          </div>

          <div
            className="absolute left-1/2 top-full -translate-x-1/2
                    w-2 h-2 bg-[#1f2933] rotate-45"
          />
        </div>
      )}

      {hovered && !slaInfo?.slaBreach && (
        <div
          className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full
               bg-[#14532d] text-white text-xs
               px-3 py-2.5 rounded-lg shadow-xl z-10
               w-64"
        >
          {/* Time details */}
          <div className="space-y-1">
            <div className="flex justify-between gap-3">
              <span className="text-green-200">Start Time</span>
              <span className="font-medium">
                {formatTime(slaInfo?.startTime)}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-green-200">End Time</span>
              <span className="font-medium">
                {formatTime(slaInfo?.expectedEndTime)}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="my-2 border-t border-green-400/30" />

          {/* Status */}
          <div className="flex items-center justify-center gap-2 font-semibold text-green-200">
            <span className="text-green-300 text-sm">●</span>
            SLA met
          </div>

          {/* Arrow */}
          <div
            className="absolute left-1/2 top-full -translate-x-1/2
                 w-2 h-2 bg-[#14532d] rotate-45"
          />
        </div>
      )}

      <Handle
        type="target"
        position={Position.Left}
        className="w-2 h-2 bg-gray-600"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-2 h-2 bg-gray-600"
      />

      {data.label}
    </div>
  );
};

export default PerformanceMetricsNode;
