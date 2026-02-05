export const jobsData = {
  nodes: [
    {
      id: "sales-extract",
      position: { x: 50, y: 150 },
      data: { label: "Sales\nExtract" },
      type: "custom",
    },
    {
      id: "customer-extract",
      position: { x: 50, y: 280 },
      data: { label: "Customer\nExtract" },
      type: "custom",
    },
    {
      id: "finance-extract",
      position: { x: 50, y: 410 },
      data: { label: "Finance\nExtract" },
      type: "custom",
    },
    {
      id: "vendor-extract",
      position: { x: 50, y: 540 },
      data: { label: "Vendor\nExtract" },
      type: "custom",
    },
    {
      id: "orders-transform",
      position: { x: 300, y: 100 },
      data: { label: "Orders\nTransform" },
      type: "custom",
    },
    {
      id: "customers-transform",
      position: { x: 300, y: 230 },
      data: { label: "Customers\nTransform" },
      type: "custom",
    },
    {
      id: "finance-reconcile",
      position: { x: 300, y: 360 },
      data: { label: "Finance\nReconcile" },
      type: "custom",
    },
    {
      id: "vendor-reconcile",
      position: { x: 300, y: 490 },
      data: { label: "Vendor\nReconcile" },
      type: "custom",
    },
    {
      id: "aggregate-metrics",
      position: { x: 580, y: 350 },
      data: { label: "Aggregate\nMetrics" },
      type: "custom",
    },
    {
      id: "sales-reporting",
      position: { x: 900, y: 50 },
      data: { label: "Sales\nReporting" },
      type: "custom",
    },
    {
      id: "finance-reporting",
      position: { x: 900, y: 180 },
      data: { label: "Finance\nReporting" },
      type: "custom",
    },
    {
      id: "vendor-reporting",
      position: { x: 900, y: 310 },
      data: { label: "Vendor\nReporting" },
      type: "custom",
    },
    {
      id: "customer-summary",
      position: { x: 900, y: 440 },
      data: { label: "Customer\nSummary" },
      type: "custom",
    },
    {
      id: "orders-summary",
      position: { x: 900, y: 570 },
      data: { label: "Orders\nSummary" },
      type: "custom",
    },
    {
      id: "sales-forecast",
      position: { x: 900, y: 700 },
      data: { label: "Sales\nForecast" },
      type: "custom",
    },
    {
      id: "marketing-campaign",
      position: { x: 1200, y: 100 },
      data: { label: "Marketing\nCampaign" },
      type: "custom",
    },
    {
      id: "ml-pipeline",
      position: { x: 1200, y: 280 },
      data: { label: "ML\nPipeline" },
      type: "custom",
    },
    {
      id: "notification",
      position: { x: 1200, y: 460 },
      data: { label: "Notification" },
      type: "custom",
    },
    {
      id: "audit-logs",
      position: { x: 1200, y: 640 },
      data: { label: "Audit\nLogs" },
      type: "custom",
    },
    {
      id: "data-quality",
      position: { x: 580, y: 650 },
      data: { label: "Data\nQuality" },
      type: "custom",
    },
  ],
  edges: [
    { id: "e1", source: "sales-extract", target: "orders-transform" },
    { id: "e2", source: "customer-extract", target: "customers-transform" },
    { id: "e3", source: "finance-extract", target: "finance-reconcile" },
    { id: "e4", source: "vendor-extract", target: "vendor-reconcile" },
    { id: "e5", source: "orders-transform", target: "aggregate-metrics" },
    { id: "e6", source: "customers-transform", target: "aggregate-metrics" },
    { id: "e7", source: "finance-reconcile", target: "aggregate-metrics" },
    { id: "e8", source: "vendor-reconcile", target: "aggregate-metrics" },
    { id: "e9", source: "aggregate-metrics", target: "sales-reporting" },
    { id: "e10", source: "aggregate-metrics", target: "finance-reporting" },
    { id: "e11", source: "aggregate-metrics", target: "vendor-reporting" },
    { id: "e12", source: "aggregate-metrics", target: "customer-summary" },
    { id: "e13", source: "aggregate-metrics", target: "orders-summary" },
    { id: "e14", source: "aggregate-metrics", target: "sales-forecast" },
    { id: "e15", source: "sales-reporting", target: "marketing-campaign" },
    { id: "e16", source: "finance-reporting", target: "marketing-campaign" },
    { id: "e17", source: "finance-reporting", target: "ml-pipeline" },
    { id: "e18", source: "vendor-reporting", target: "ml-pipeline" },
    { id: "e19", source: "customer-summary", target: "ml-pipeline" },
    { id: "e20", source: "orders-summary", target: "notification" },
    { id: "e21", source: "sales-forecast", target: "audit-logs" },
    { id: "e22", source: "vendor-reporting", target: "notification" },
    { id: "e23", source: "aggregate-metrics", target: "data-quality" },
  ],
};

const SLA_CONFIG = {
  "sales-extract":        { expected: 20, breach: 0 },
  "customer-extract":     { expected: 85, breach: 0 },
  "finance-extract":      { expected: 80, breach: 0 },
  "vendor-extract":       { expected: 48, breach: 0 },

  "orders-transform":     { expected: 42, breach: 0 },
  "customers-transform":  { expected: 68, breach: 0 },
  "finance-reconcile":    { expected: 56, breach: 0 },
  "vendor-reconcile":     { expected: 63, breach: 0 },

  "aggregate-metrics":    { expected: 72, breach: 0 },

  "sales-reporting":      { expected: 37, breach: 0 },
  "finance-reporting":    { expected: 22, breach: 14 },
  "vendor-reporting":     { expected: 85, breach: 0 },
  "customer-summary":     { expected: 35, breach: 0 },
  "orders-summary":       { expected: 60, breach: 0 },
  "sales-forecast":       { expected: 27, breach: 15 },

  "marketing-campaign":   { expected: 84, breach: 49 },
  "ml-pipeline":          { expected: 11, breach: 57 },
  "notification":         { expected: 53, breach: 0 },
  "audit-logs":           { expected: 22, breach: 5 },

  "data-quality":         { expected: 82, breach: 0 },
};


export const generateSLAData = () => {
  const now = new Date();
 
  const addMinutes = (date, minutes) =>
    new Date(date.getTime() + minutes * 60000);

  const completionTimes = {};


  const getParentDelayTime = (nodeId) => {
  const parentEdges = jobsData.edges.filter((edge) => edge.target === nodeId);
  if (parentEdges.length === 0) return 0;

  return Math.max(
    ...parentEdges.map(
      (edge) => slaData[edge.source]?.breachDuration || 0
    )
  );
};

const getParentExpectedCompletionTime = (nodeId) => {
  const parentEdges = jobsData.edges.filter((edge) => edge.target === nodeId);
  if (parentEdges.length === 0) return now;

  const parentTimes = parentEdges.map(
    (edge) => slaData[edge.source].expectedEndTime
  );

  return new Date(Math.max(...parentTimes.map((t) => t.getTime())));
};

const processNode = (nodeId) => {
  const startTime = getParentExpectedCompletionTime(nodeId);

  const { expected, breach } = SLA_CONFIG[nodeId];

  const expectedEndTime = addMinutes(startTime, expected);
  const actualEndTime = addMinutes(expectedEndTime, breach);

  const parentDelayTime = getParentDelayTime(nodeId);

  completionTimes[nodeId] = actualEndTime;

  return {
    startTime,
    expectedEndTime,
    actualEndTime,
    slaBreach: breach > 0,
    breachDuration: breach,
    parentDelayTime,
  };
};


  const slaData = {};

  // Process in topological order (level by level)
  const processedNodes = new Set();

  const canProcess = (nodeId) => {
    const parentEdges = jobsData.edges.filter((edge) => edge.target === nodeId);
    return parentEdges.every((edge) => processedNodes.has(edge.source));
  };

  while (processedNodes.size < jobsData.nodes.length) {
    for (const node of jobsData.nodes) {
      if (!processedNodes.has(node.id) && canProcess(node.id)) {
        slaData[node.id] = processNode(node.id);
        processedNodes.add(node.id);
      }
    }
  }

  return slaData;
};

