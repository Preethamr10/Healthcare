import React, { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { networkData } from '../data/egfrData';
import { NetworkGraph } from './NetworkGraph';

type SortField = 'protein' | 'degree' | 'betweenness' | 'closeness' | 'role';
type SortOrder = 'asc' | 'desc';

export function NetworkTab() {
  const [sortField, setSortField] = useState<SortField>('degree');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const sortedData = [...networkData].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortOrder === 'asc' 
        ? aValue.localeCompare(bValue) 
        : bValue.localeCompare(aValue);
    } else if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    }
    return 0;
  });

  const SortableHeader = ({ field, label }: { field: SortField, label: string }) => (
    <th 
      className="px-6 py-4 cursor-pointer hover:bg-slate-100 transition-colors group select-none"
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center gap-1">
        {label}
        <ArrowUpDown className={`w-4 h-4 transition-opacity ${sortField === field ? 'opacity-100 text-indigo-600' : 'opacity-0 group-hover:opacity-50'}`} />
      </div>
    </th>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">PPI Network Analysis</h2>
          <p className="text-slate-500 mt-1">
            Interactive force-directed graph illustrating EGFR's signaling context. Drag nodes to explore connections; hover for detailed metrics.
          </p>
        </div>

        <div className="mt-8 relative">
          <NetworkGraph />
          <div className="absolute top-4 left-4 pointer-events-none bg-slate-900/80 backdrop-blur-md px-3 py-2 rounded-lg text-xs text-slate-300 border border-slate-700/50">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500 block"></span> EGFR Hub
            </span>
            <span className="flex items-center gap-2 mt-1">
              <span className="w-3 h-3 rounded-full bg-blue-500 block"></span> Interactors
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-900">Network Centrality Metrics</h3>
          <span className="text-xs font-medium text-slate-500 bg-slate-200 px-2 py-1 rounded-md">Click headers to sort</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-500 uppercase tracking-wider">
                <SortableHeader field="protein" label="Protein" />
                <SortableHeader field="degree" label="Degree" />
                <SortableHeader field="betweenness" label="Betweenness" />
                <SortableHeader field="closeness" label="Closeness" />
                <SortableHeader field="role" label="Role" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {sortedData.map((row) => (
                <tr key={row.protein} className={`hover:bg-slate-50 transition-colors ${row.protein === 'EGFR' ? 'bg-indigo-50/30' : ''}`}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-900">
                    {row.protein}
                    {row.protein === 'EGFR' && <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-100 text-indigo-800">Target</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                    {row.degree}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                    {row.betweenness.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                    {row.closeness.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {row.role}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-100 rounded-2xl p-6 border border-slate-200">
        <h4 className="text-slate-800 font-semibold mb-2">Analysis Note</h4>
        <p className="text-slate-600 text-sm leading-relaxed">
          The Protein-Protein Interaction (PPI) network represented here illustrates the wild-type EGFR signaling context rather than mutation-specific rewiring. It highlights EGFR's role as a major network hub (highest degree, betweenness, and closeness centrality), indicating that any structural perturbations caused by the studied mutations (such as T790M or L858R) have the potential to propagate widely through critical downstream pathways including PI3K/AKT, MAPK, and STAT signaling cascades.
        </p>
      </div>
    </div>
  );
}
