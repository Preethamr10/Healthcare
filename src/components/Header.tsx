import React from 'react';
import { Activity } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center px-6 shadow-sm z-10">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg">
          <Activity className="w-6 h-6 text-indigo-600" />
        </div>
        <div>
          <h1 className="font-semibold text-gray-900 leading-tight">
            EGFR Mutation Comparative Assessment
          </h1>
          <div className="text-xs text-gray-500 font-medium">
            Healthcare Analytics 2025–26 | RVCE
          </div>
        </div>
      </div>
    </header>
  );
}
