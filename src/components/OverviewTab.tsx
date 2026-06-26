import React from 'react';
import { Activity, CheckCircle, Share2 } from 'lucide-react';
import { rankingData } from '../data/egfrData';
import { MutationBadge } from './MutationBadge';

export function OverviewTab() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Project Overview</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Team Members</h3>
            <ul className="space-y-1 text-slate-700">
              <li>Yug Shivhare (1RV23AI125)</li>
              <li>Sidharth A (1RV23AI101)</li>
              <li>Preetham R (1RV23AI075)</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Academic Details</h3>
            <ul className="space-y-1 text-slate-700">
              <li><span className="font-medium">Guide:</span> Dr. A H Manjunatha Reddy</li>
              <li><span className="font-medium">Course:</span> Healthcare Analytics 2025–26</li>
              <li><span className="font-medium">Institution:</span> RVCE, Bengaluru</li>
            </ul>
          </div>
        </div>

        <div className="prose max-w-none text-slate-600">
          <p className="text-lg leading-relaxed">
            EGFR (Epidermal Growth Factor Receptor) is a receptor tyrosine kinase heavily involved in Non-Small Cell Lung Cancer (NSCLC). 
            This project compares wild-type EGFR against five clinically relevant mutations (L858R, T790M, C797S, G719S, Exon 20 insertion). 
            We analyze their effects using three distinct dimensions: structural stability (ΔΔG), Ramachandran stereochemical quality, 
            and Protein-Protein Interaction (PPI) network metrics.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
            <Activity className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Structural Stability</h3>
          <p className="text-slate-600 text-sm">
            Evaluating the thermodynamic effects of mutations through ΔΔG (kcal/mol) to determine if structural shifts stabilize or destabilize the protein configuration.
          </p>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Ramachandran Validation</h3>
          <p className="text-slate-600 text-sm">
            Assessing stereochemical quality by analyzing dihedral angles (Phi and Psi), quantifying the percentage of residues in favored vs. outlier regions.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
            <Share2 className="w-6 h-6 text-amber-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">PPI Network Analysis</h3>
          <p className="text-slate-600 text-sm">
            Mapping EGFR's role within cellular signaling pathways using network centrality metrics like degree, betweenness, and closeness.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 bg-slate-50">
          <h3 className="text-lg font-bold text-slate-900">Selected Mutations Summary</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">Mutation</th>
                <th className="px-6 py-4">Classification</th>
                <th className="px-6 py-4">Clinical Significance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rankingData.map((mut) => (
                <tr key={mut.mutation} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-900">
                    {mut.mutation}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <MutationBadge type={mut.type} />
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {mut.overallImpact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
