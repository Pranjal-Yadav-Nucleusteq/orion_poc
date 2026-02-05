import { AlertTriangle } from "lucide-react";
import React from "react";

const STATIC_ERROR = {
  label: "Spark Job",
  error:
    "An error occurred while calling o514.jdbc. Job aborted due to stage failure. Cannot insert the value NULL into column 'P4PPeriodId'.",
  stackTrace: `Exception: An error occurred while calling o514.jdbc.
org.apache.spark.SparkException: Job aborted due to stage failure: Task 13 in stage 129.0 failed 4 times...
java.sql.BatchUpdateException: Cannot insert the value NULL into column 'P4PPeriodId', table 'MTX_PRD.staging.DB_DcProductivity_Pre'; column does not allow nulls. INSERT fails.
	at com.microsoft.sqlserver.jdbc.SQLServerPreparedStatement.executeBatch(SQLServerPreparedStatement.java:2181)
	at org.apache.spark.sql.execution.datasources.jdbc.JdbcUtils$.savePartition(JdbcUtils.scala:904)
	at org.apache.spark.scheduler.DAGScheduler.abortStage(DAGScheduler.scala:4689)
	at org.apache.spark.scheduler.DAGScheduler.handleTaskSetFailed(DAGScheduler.scala:2038)
	at org.apache.spark.executor.Executor$TaskRunner.run(Executor.scala:1084)
	at java.base/java.lang.Thread.run(Thread.java:840)
	...`,
};

const ErrorSidePanel = ({ showSidePanel, onClose }) => {
  if (!showSidePanel) return;
  return (
    <div className="fixed right-0 top-0 h-full w-[400px] bg-white text-zinc-900 shadow-xl z-50 flex flex-col border-l border-zinc-200">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-zinc-200">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          <span className="font-medium">{STATIC_ERROR.label} Failed</span>
        </div>
        <button onClick={onClose} className="text-zinc-500 hover:text-zinc-900">
          ✕
        </button>
      </div>

      {/* Body */}
      <div className="p-4 overflow-y-auto flex-1 text-sm space-y-3">
        <div className="text-red-600 font-medium">Error Summary</div>
        <div className="bg-red-50 border border-red-200 p-3 rounded text-xs text-red-800">
          {STATIC_ERROR.error}
        </div>

        <div className="text-zinc-500 text-xs mt-4">Full Stack Trace</div>
        <pre className="bg-zinc-100 border border-zinc-200 p-3 rounded text-xs overflow-x-auto text-zinc-800">
          {STATIC_ERROR.stackTrace}
        </pre>
      </div>
    </div>
  );
};

export default ErrorSidePanel;
