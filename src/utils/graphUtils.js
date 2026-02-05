//will return the current node's all predecessor
export const findPredecessors = (nodeId, edges, visited= new Set()) => {
    if(visited.has(nodeId)) return visited;
    visited.add(nodeId);

    edges.forEach(edge => {
        if(edge.target === nodeId){
            findPredecessors(edge.source, edges, visited);
        }
    })

    return visited;
}


//will return the current nodes all successors
export const findSuccessors = (nodeId, edges, visited = new Set())=>{
    if(visited.has(nodeId)) return visited;
    visited.add(nodeId);

    edges.forEach(edge => {
        if(edge.source === nodeId){
            findSuccessors(edge.target, edges, visited);
        }
    })
    return visited;
}

export const calculateHighlightedElements = (selectedNodeId, edges) => {
    if(!selectedNodeId) {
        return {
            highlightedNodes: new Set(),
            highlightedEdges: new Set(),
        }
    }

    const predecessor = findPredecessors(selectedNodeId, edges);
    const successors = findSuccessors(selectedNodeId, edges);

    const allHighlightedNodes = new Set([...predecessor, ...successors]);

    const allHighlightedEdges= new Set();
    edges.forEach(edge => {
        if(allHighlightedNodes.has(edge.source) && allHighlightedNodes.has(edge.target)){
            allHighlightedEdges.add(edge.id);
        }
    })

    return {
        highlightedNodes: allHighlightedNodes,
        highlightedEdges: allHighlightedEdges,
    }
}