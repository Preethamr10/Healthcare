import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { rankingData } from '../data/egfrData';
import { MutationBadge, cn } from './MutationBadge';

const radarData = [
  { axis: "Destabilization", "Wild Type": 0, "L858R": 0.2, "G719S": 0.1, "C797S": 0.6, "Exon 20 Ins": 0.8, "T790M": 1.0, fullMark: 1 },
  { axis: "Ramachandran Deviation", "Wild Type": 0, "L858R": 0.2, "G719S": 0.2, "C797S": 0.8, "Exon 20 Ins": 1.0, "T790M": 0.6, fullMark: 1 },
  { axis: "Resistance Relevance", "Wild Type": 0, "L858R": 0.3, "G719S": 0.2, "C797S": 0.9, "Exon 20 Ins": 0.8, "T790M": 1.0, fullMark: 1 },
];

export function RankingTab() {
  const sortedRanking = [...rankingData].sort((a, b) => a.rank - b.rank);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Integrated Mutation Ranking</h2>
          <p className="text-slate-500 mt-1">
            Comprehensive assessment combining structural stability, stereochemical quality, and clinical impact.
          </p>
        </div>

        <div className="overflow-x-auto mt-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Mutation</th>
                <th className="px-6 py-4">ΔΔG</th>
                <th className="px-6 py-4">Favored (%)</th>
                <th className="px-6 py-4">Outliers (%)</th>
                <th className="px-6 py-4">Classification</th>
                <th className="px-6 py-4">Overall Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {sortedRanking.map((row) => (
                <tr key={row.mutation} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                      row.rank === 1 ? "bg-red-100 text-red-700 border border-red-200" :
                      row.rank === 2 ? "bg-orange-100 text-orange-700 border border-orange-200" :
                      row.rank === 3 ? "bg-amber-100 text-amber-700 border border-amber-200" :
                      "bg-slate-100 text-slate-700 border border-slate-200"
                    )}>
                      {row.rank}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-bold text-slate-900">
                    {row.mutation}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-600 font-medium">
                    {row.ddG > 0 ? `+${row.ddG}` : row.ddG}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                    {row.favored}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-600 font-medium">
                    {row.outliers}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <MutationBadge type={row.type} />
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700">
                    {row.overallImpact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 flex flex-col items-center">
          <h3 className="text-lg font-bold text-slate-900 mb-2 w-full text-left">Mutation Profiling (Normalized)</h3>
          <div className="h-[350px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="axis" tick={{ fill: '#64748b', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 1]} tick={false} axisLine={false} />
                <Tooltip wrapperStyle={{ zIndex: 100 }} />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                
                <Radar name="T790M" dataKey="T790M" stroke="#ef4444" fill="#ef4444" fillOpacity={0.4} />
                <Radar name="Exon 20 Ins" dataKey="Exon 20 Ins" stroke="#f97316" fill="#f97316" fillOpacity={0.3} />
                <Radar name="L858R" dataKey="L858R" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Radar name="Wild Type" dataKey="Wild Type" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Key Findings</h3>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold">1</div>
              <div>
                <h4 className="font-semibold text-slate-900">T790M demonstrates highest structural impact</h4>
                <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                  The T790M "gatekeeper" mutation ranks highest in overall severity, characterized by extreme structural destabilization (ΔΔG = 2.3 kcal/mol). This profound thermodynamic shift is the primary mechanism conferring resistance to first and second-generation TKIs.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">2</div>
              <div>
                <h4 className="font-semibold text-slate-900">Exon 20 Insertion & C797S show stereochemical strain</h4>
                <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                  Both Exon 20 insertions and the C797S mutation display the highest levels of Ramachandran outliers (5% and 4% respectively). This geometric distortion indicates a constrained kinase domain, altering drug-binding site topology significantly.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">3</div>
              <div>
                <h4 className="font-semibold text-slate-900">Activating mutations contrast with resistance profiles</h4>
                <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                  Unlike resistance mutations, activating variants like L858R and G719S exhibit negative ΔΔG values (stabilizing) and fewer Ramachandran deviations. Their mechanism involves stabilizing the active conformation rather than disrupting inhibitor binding, requiring different therapeutic strategies.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
