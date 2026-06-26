import React from 'react';
import { LayoutDashboard, Activity, CheckCircle, Share2, Trophy } from 'lucide-react';
import { cn } from './MutationBadge';

export type TabID = 'overview' | 'stability' | 'ramachandran' | 'network' | 'ranking';

interface SidebarProps {
  activeTab: TabID;
  setActiveTab: (tab: TabID) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'stability', label: 'Stability (ΔΔG)', icon: Activity },
    { id: 'ramachandran', label: 'Ramachandran', icon: CheckCircle },
    { id: 'network', label: 'PPI Network', icon: Share2 },
    { id: 'ranking', label: 'Mutation Ranking', icon: Trophy },
  ] as const;

  return (
    <div className="w-64 bg-slate-900 h-screen flex flex-col text-slate-300">
      <div className="p-6">
        <h2 className="text-xl font-bold text-white tracking-wide">EGFR<span className="text-indigo-400">ANALYTICS</span></h2>
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",
                isActive 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" 
                  : "hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-indigo-200" : "text-slate-400")} />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="p-4 m-4 bg-slate-800 rounded-xl">
        <div className="text-xs text-slate-400">Dataset Version</div>
        <div className="text-sm font-medium text-slate-200">v1.0 (Static)</div>
      </div>
    </div>
  );
}
