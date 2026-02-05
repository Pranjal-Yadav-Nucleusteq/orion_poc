const Sidebar = ({
  currentView,
  onViewChange,
  selectedJob,
  onJobSelect,
  jobOptions,
  onAddNode,
  handleStart,
  isRunning,
  handleReset,
  isExecutionComplete,
}) => {
  const isDependencyView = currentView === "Job Dependency Explorer";
  const isOrchestrationView = currentView === "Live DAG Orchestration";

  return (
    <div className="w-72 bg-white border-r border-gray-200 p-6 flex flex-col overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          DAG Pipeline Monitor
        </h1>
        <p className="text-sm text-gray-500">Enterprise Data Platform</p>
      </div>

      <div className="mb-6">
        <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wider">
          Select View
        </label>
        <select
          className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          value={currentView}
          onChange={(e) => onViewChange(e.target.value)}
        >
          <option>Job Dependency Explorer</option>
          <option>Live DAG Orchestration</option>
          <option>Performance Metrics</option>
        </select>
      </div>

      {/* Job Dependency Explorer Controls */}
      {isDependencyView && (
        <>
          <div className="mb-6">
            <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wider">
              Select Job
            </label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedJob}
              onChange={onJobSelect}
            >
              <option>All Jobs</option>
              {jobOptions.map((option) => (
                <option key={option.id} value={option.label}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wider">
              Actions
            </label>
            <button
              onClick={onAddNode}
              className="w-full px-4 py-2 bg-green-600 text-white border-none rounded-lg cursor-pointer text-sm font-medium hover:bg-green-700 transition-colors mb-2"
            >
              + Add New Dependency
            </button>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900 m-0">
              <span className="font-semibold">💡 Tip:</span> Select a job to
              view its dependencies. Drag nodes to reposition them.
            </p>
          </div>
        </>
      )}

      {/* Live DAG Orchestration Controls */}
      {isOrchestrationView && (
        <>
          <div className="mb-6">
            <label className="block text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wider">
              Execution Controls
            </label>
            <div className="flex gap-2 mb-3">
              <button
                disabled={isRunning}
                onClick={handleStart}
                className="
    flex-1 px-4 py-2 rounded-lg text-sm font-medium
    flex items-center justify-center gap-1.5
    transition-colors

    bg-blue-600 text-white hover:bg-blue-700
    disabled:bg-gray-400 disabled:text-gray-700
    disabled:cursor-not-allowed disabled:hover:bg-gray-400
  "
              >
                ▶ Start
              </button>
              <button
                disabled={isRunning && !isExecutionComplete}
                onClick={handleReset}
                className="
    bg-gray-200 text-gray-800
    disabled:bg-gray-100 disabled:text-gray-400
    disabled:cursor-not-allowed
  "
              >
                ↻ Reset
              </button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wider">
              Execution States
            </label>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 border-[3px] border-gray-200"></div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Pending
                  </div>
                  <div className="text-xs text-gray-500">Waiting</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 border-[3px] border-amber-200"></div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Running
                  </div>
                  <div className="text-xs text-gray-500">Executing</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600 border-[3px] border-green-200"></div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Success
                  </div>
                  <div className="text-xs text-gray-500">Completed</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-600 border-[3px] border-red-200"></div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Error
                  </div>
                  <div className="text-xs text-gray-500">Failed</div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

    </div>
  );
};

export default Sidebar;
