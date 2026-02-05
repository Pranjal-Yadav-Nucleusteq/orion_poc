import React from 'react'

const Header = ({ currentView, selectedJob }) => {
  const getSubtitle = () => {
    if (currentView === 'Live DAG Orchestration') {
      return 'Real-time Execution Monitor';
    } else if (currentView === 'Performance Metrics') {
      return selectedJob !== 'All Jobs' 
        ? `Viewing dependencies for: ${selectedJob}`
        : 'Viewing all performance metrics';
    } else {
      return selectedJob === 'All Jobs' 
        ? 'Viewing all jobs and dependencies' 
        : `Viewing ${selectedJob} and its dependencies`;
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-8 py-6">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">
        {currentView}
      </h2>
      <div className="flex items-center text-sm text-gray-500">
        <div className={`w-2 h-2 rounded-full mr-2 ${currentView === 'Live DAG Orchestration' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
        {getSubtitle()}
      </div>
    </div>
  );
};


export default Header