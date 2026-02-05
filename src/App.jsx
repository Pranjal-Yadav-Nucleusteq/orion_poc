import { useCallback, useEffect, useRef } from "react";
import { jobsData } from "./data/jobsData";
import useDependencyExplorerData from "./hooks/useDependencyExplorerData";
import useOrchestrationData from "./hooks/useOrchestrationData";
import usePerformanceMetricsData from "./hooks/usePerformanceMetricsData";

import { useState } from "react";
import Sidebar from "./components/SideBar";
import Header from "./components/Header";
import JobDependencyExplorerView from "./components/Views/JobDependencyExplorerView";
import LiveDAGOrchestrationView from "./components/Views/LiveDAGOrchestrationView";
import PerformanceMetricsView from "./components/Views/PerformanceMetricsView";
import { Toaster } from "react-hot-toast";
import ErrorSidePanel from "./components/ErrorPanel";
export default function App() {
  const [currentView, setCurrentView] = useState("Job Dependency Explorer");
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [selectedJob, setSelectedJob] = useState("All Jobs");
  const [baseNodes, setBaseNodes] = useState(jobsData.nodes);
  const [baseEdges, setBaseEdges] = useState(jobsData.edges);

  const [addNode, setAddNode] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const initialEdgesRef = useRef(jobsData.edges);

  const createInitialExecutionStates = (nodes) =>
    nodes.reduce((acc, node) => {
      acc[node.id] = "pending";
      return acc;
    }, {});

  const [executionStates, setExecutionStates] = useState(() =>
    createInitialExecutionStates(jobsData.nodes),
  );

  const isExecutionComplete = Object.values(executionStates).every(
    (state) => state === "success",
  );

  const failedOnceRef = useRef(new Set());

  const dependencyData = useDependencyExplorerData(
    selectedNodeId,
    baseNodes,
    baseEdges,
  );
  const orchestrationData = useOrchestrationData(
    selectedNodeId,
    baseNodes,
    baseEdges,
    executionStates,
  );
  const performanceData = usePerformanceMetricsData(
    baseNodes,
    baseEdges,
    executionStates,
    selectedNodeId,
  );

  const jobOptions = baseNodes.map((node) => ({
    id: node.id,
    label: node.data.label.replace("\n", " "),
  }));

  const onNodeClick = useCallback((event, node) => {
    if (!node || !node.id) {
      // Deselect any selected node
      setSelectedNodeId(null);
      setSelectedJob("All Jobs");
      return;
    }

    setSelectedNodeId((prev) => {
      if (prev === node.id) {
        setSelectedJob("All Jobs");
        return null;
      } else {
        setSelectedJob(node.data.label.replace("\n", " "));
        return node.id;
      }
    });
  }, []);

  const handleJobSelect = (e) => {
    const jobName = e.target.value;
    setSelectedJob(jobName);

    if (jobName === "All Jobs") {
      setSelectedNodeId(null);
    } else {
      const node = baseNodes.find(
        (n) => n.data.label.replace("\n", " ") === jobName,
      );
      if (node) {
        setSelectedNodeId(node.id);
      }
    }
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    setIsRunning(false);
      if (view !== "Job Dependency Explorer") {
    setBaseEdges(initialEdgesRef.current);
  }
  };

  const handleAddNode = () => {
    setAddNode(true);
  };

  const canExecuteNode = useCallback(
    (nodeId, currentStates) => {
      const dependencies = baseEdges
        .filter((edge) => edge.target === nodeId)
        .map((edge) => edge.source);
      if (dependencies.length === 0) {
        return currentStates[nodeId] === "pending";
      }
      return (
        dependencies.every((depId) => currentStates[depId] === "success") &&
        currentStates[nodeId] === "pending"
      );
    },
    [baseEdges],
  );
  const getExecutableNodes = useCallback(
    (currentStates) => {
      return baseNodes
        .map((node) => node.id)
        .filter((nodeId) => canExecuteNode(nodeId, currentStates));
    },
    [baseNodes, canExecuteNode],
  );


  const executeNode = useCallback((nodeId) => {
    setExecutionStates((s) => ({ ...s, [nodeId]: "running" }));

    const executionTime = Math.floor(Math.random() * 5000) + 5000; // 5-10s

    setTimeout(() => {
      if (
        nodeId === "aggregate-metrics" &&
        !failedOnceRef.current.has(nodeId)
      ) {
        failedOnceRef.current.add(nodeId);

        setExecutionStates((s) => ({ ...s, [nodeId]: "error" }));

        setTimeout(() => {
          setExecutionStates((s) => ({ ...s, [nodeId]: "running" }));

          setTimeout(() => {
            setExecutionStates((s) => ({ ...s, [nodeId]: "success" }));
          }, 5000);
        }, 17000);

        return;
      }

      // Normal nodes succeed
      setExecutionStates((s) => ({ ...s, [nodeId]: "success" }));
    }, executionTime);
  }, []);

  const executeStep = useCallback(() => {
    setExecutionStates((prev) => {
      const executable = getExecutableNodes(prev);
      if (executable.length === 0) {
        return prev;
      }
      const next = { ...prev };
      executable.forEach((id) => {
        next[id] = "running";
        executeNode(id);
      });
      return next;
    });
  }, [getExecutableNodes, executeNode]);

  useEffect(() => {
    if (currentView !== "Live DAG Orchestration") return;
    if (!isRunning) return;
    const startTimeout = setTimeout(() => {
      executeStep();
    }, 0);
    const interval = setInterval(() => {
      executeStep();
    }, 500);
    return () => {
      clearTimeout(startTimeout);
      clearInterval(interval);
    };
  }, [currentView, executeStep, isRunning]);

  useEffect(() => {
    if (!isRunning) return;

    if (isExecutionComplete) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsRunning(false);
    }
  }, [isExecutionComplete, isRunning]);

  const handleStart = () => {
    setExecutionStates(createInitialExecutionStates(jobsData.nodes));
    failedOnceRef.current.clear();
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);

    setExecutionStates(createInitialExecutionStates(jobsData.nodes));

    failedOnceRef.current.clear();
  };

  const renderView = () => {
    switch (currentView) {
      case "Job Dependency Explorer":
        return (
          <JobDependencyExplorerView
            nodes={dependencyData.nodes}
            edges={dependencyData.edges}
            onNodeClick={onNodeClick}
            addNode={addNode}
            setAddNode={setAddNode}
            setBaseNodes={setBaseNodes}
            setBaseEdges={setBaseEdges}
          />
        );
      case "Live DAG Orchestration":
        return (
          <LiveDAGOrchestrationView
            nodes={orchestrationData.nodes}
            edges={orchestrationData.edges}
            onNodeClick={onNodeClick}
          />
        );
      case "Performance Metrics":
        return (
          <PerformanceMetricsView
            nodes={performanceData.nodes}
            edges={performanceData.edges}
            onNodeClick={onNodeClick}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
     <Toaster position="top-center" />
    <div className="flex h-screen w-screen bg-gray-50">
      <Sidebar
        currentView={currentView}
        onViewChange={handleViewChange}
        selectedJob={selectedJob}
        onJobSelect={handleJobSelect}
        handleStart={handleStart}
        isRunning={isRunning}
        handleReset={handleReset}
        isExecutionComplete={isExecutionComplete}
        jobOptions={jobOptions}
        onAddNode={handleAddNode}
      />
      <div className="flex-1 flex flex-col">
        <Header
          selectedJob={selectedJob}
          jobOptions={jobOptions}
          onJobSelect={handleJobSelect}
          currentView={currentView}
        />
        {renderView()}
      </div>
    </div>
    </>
  );
}
