import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, ComposedChart } from 'recharts';
import { ramachandranData } from '../data/egfrData';
import { cn } from './MutationBadge';

export function RamachandranTab() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Ramachandran Validation</h2>
          <p className="text-slate-500 mt-1">
            Stereochemical quality assessment based on the distribution of Phi and Psi dihedral angles.
          </p>
        </div>

        <div className="h-[400px] w-full mt-8">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={ramachandranData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="mutation" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
              <YAxis 
                yAxisId="left"
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b' }}
                label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft', fill: '#64748b', dy: 40 }}
              />
              <YAxis 
                yAxisId="right" 
                orientation="right" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: '#ef4444' }}
                domain={[0, 'dataMax + 2']}
              />
              <Tooltip 
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar yAxisId="left" dataKey="favored" name="Favored (%)" stackId="a" fill="#3b82f6" radius={[0, 0, 4, 4]} maxBarSize={60} />
              <Bar yAxisId="left" dataKey="allowed" name="Allowed (%)" stackId="a" fill="#f59e0b" maxBarSize={60} />
              <Bar yAxisId="left" dataKey="outliers" name="Outliers (%)" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={60} />
              
              <Line 
                yAxisId="right" 
                type="monotone" 
                dataKey="outliers" 
                name="Outliers Trend" 
                stroke="#ef4444" 
                strokeWidth={3}
                dot={{ r: 6, fill: '#ef4444', stroke: '#fff', strokeWidth: 2 }}
                activeDot={{ r: 8 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 bg-slate-50">
          <h3 className="text-lg font-bold text-slate-900">Stereochemical Quality Table</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">Mutation</th>
                <th className="px-6 py-4">Favored (%)</th>
                <th className="px-6 py-4">Allowed (%)</th>
                <th className="px-6 py-4">Outliers (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ramachandranData.map((row) => {
                const hasHighOutliers = row.outliers > 3;
                
                return (
                  <tr key={row.mutation} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-900">
                      {row.mutation}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-blue-600 font-medium">
                      {row.favored}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-amber-600 font-medium">
                      {row.allowed}%
                    </td>
                    <td className={cn(
                      "px-6 py-4 whitespace-nowrap font-bold",
                      hasHighOutliers ? "text-red-600 bg-red-50/50" : "text-slate-600"
                    )}>
                      {row.outliers}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
        <h4 className="text-amber-900 font-semibold mb-2">Analysis Interpretation</h4>
        <p className="text-amber-800/80 text-sm leading-relaxed">
          The Ramachandran analysis demonstrates that all mutated structures maintain a generally acceptable stereochemical quality, with over 88% of residues in the favored region. However, a clear trend emerges: complex resistance mutations (particularly Exon 20 insertion and C797S) introduce higher levels of structural strain, evidenced by an increase in Ramachandran outliers (&gt;3%). This suggests localized geometric distortions around the mutation sites that could contribute to altered drug affinity.
        </p>
      </div>
    </div>
  );
}
