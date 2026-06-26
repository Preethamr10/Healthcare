import React, { useRef, useEffect, useState, useMemo } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { ppiNodes, ppiLinks, networkData } from '../data/egfrData';

export function NetworkGraph() {
  const fgRef = useRef<any>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight || 500
        });
      }
    };
    
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Enhance nodes with metrics from networkData for visual encoding
  const graphData = useMemo(() => {
    const nodes = ppiNodes.map(node => {
      const metrics = networkData.find(n => n.protein === node.id);
      return {
        ...node,
        val: metrics ? metrics.degree : 2, // Size proportional to degree
        color: node.id === 'EGFR' ? '#ef4444' : '#3b82f6',
        metrics
      };
    });
    
    return {
      nodes,
      links: [...ppiLinks]
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-[500px] bg-slate-900 rounded-xl overflow-hidden shadow-inner cursor-move">
      <ForceGraph2D
        ref={fgRef}
        width={dimensions.width}
        height={dimensions.height}
        graphData={graphData}
        nodeLabel={(node: any) => `
          <div class="bg-slate-800 text-white p-3 rounded-lg shadow-xl text-sm border border-slate-700">
            <div class="font-bold text-base mb-1 border-b border-slate-600 pb-1">${node.id}</div>
            <div class="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
              <span class="text-slate-400">Role:</span> <span>${node.metrics?.role || 'Unknown'}</span>
              <span class="text-slate-400">Degree:</span> <span>${node.metrics?.degree || 0}</span>
              <span class="text-slate-400">Betweenness:</span> <span>${node.metrics?.betweenness || 0}</span>
              <span class="text-slate-400">Closeness:</span> <span>${node.metrics?.closeness || 0}</span>
            </div>
          </div>
        `}
        nodeColor="color"
        nodeRelSize={6}
        linkColor={() => '#475569'}
        linkWidth={1.5}
        d3VelocityDecay={0.3}
        onNodeClick={(node) => {
          // Center on node click
          if (fgRef.current) {
            fgRef.current.centerAt(node.x, node.y, 1000);
            fgRef.current.zoom(2, 2000);
          }
        }}
        cooldownTicks={100}
        onEngineStop={() => {
          if (fgRef.current) {
            fgRef.current.zoomToFit(400, 50);
          }
        }}
      />
    </div>
  );
}
