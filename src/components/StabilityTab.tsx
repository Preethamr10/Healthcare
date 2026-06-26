import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { stabilityData } from '../data/egfrData';
import { cn } from './MutationBadge';

export function StabilityTab() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Structural Stability (ΔΔG)</h2>
          <p className="text-slate-500 mt-1">
            Thermodynamic effects of mutations measured in kcal/mol. Positive values indicate destabilization; negative values indicate stabilization.
          </p>
        </div>

        <div className="h-96 w-full mt-8">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stabilityData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="mutation" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b' }}
                label={{ value: 'ΔΔG (kcal/mol)', angle: -90, position: 'insideLeft', fill: '#64748b', dy: 40 }}
              />
              <Tooltip 
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
              />
              <ReferenceLine y={0} stroke="#94a3b8" strokeWidth={2} />
              <Bar dataKey="ddG" radius={[4, 4, 0, 0]} maxBarSize={60}>
                {stabilityData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.ddG > 0 ? '#ef4444' : entry.ddG < 0 ? '#10b981' : '#94a3b8'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 bg-slate-50">
          <h3 className="text-lg font-bold text-slate-900">Stability Data Table</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">Mutation</th>
                <th className="px-6 py-4">ΔΔG (kcal/mol)</th>
                <th className="px-6 py-4">Stability Class</th>
                <th className="px-6 py-4">Interpretation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {stabilityData.map((row) => {
                const isDestabilizing = row.ddG > 0;
                const isStabilizing = row.ddG < 0;
                
                return (
                  <tr 
                    key={row.mutation} 
                    className={cn(
                      "transition-colors",
                      isDestabilizing ? "bg-red-50/30 hover:bg-red-50/60" : 
                      isStabilizing ? "bg-emerald-50/30 hover:bg-emerald-50/60" : 
                      "hover:bg-slate-50"
                    )}
                  >
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-900">
                      {row.mutation}
                    </td>
                    <td className={cn(
                      "px-6 py-4 whitespace-nowrap font-semibold",
                      isDestabilizing ? "text-red-600" : isStabilizing ? "text-emerald-600" : "text-slate-500"
                    )}>
                      {row.ddG > 0 ? `+${row.ddG}` : row.ddG}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {isDestabilizing ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
                          Destabilizing
                        </span>
                      ) : isStabilizing ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
                          Stabilizing
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200">
                          Reference
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {row.interpretation}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
        <h4 className="text-indigo-900 font-semibold mb-2">Analysis Interpretation</h4>
        <p className="text-indigo-800/80 text-sm leading-relaxed">
          The structural stability analysis reveals two distinct patterns. Activating mutations like L858R and G719S exhibit negative ΔΔG values, indicating a stabilizing structural shift that locks the kinase in an active conformation. In contrast, resistance mutations (T790M, C797S, Exon 20 Ins) show significant positive ΔΔG values, suggesting localized destabilization that likely alters the drug-binding pocket conformation, preventing tyrosine kinase inhibitors (TKIs) from binding effectively.
        </p>
      </div>
    </div>
  );
}
