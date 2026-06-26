import React, { useState } from 'react';
import { Sidebar, type TabID } from './components/Sidebar';
import { Header } from './components/Header';
import { OverviewTab } from './components/OverviewTab';
import { StabilityTab } from './components/StabilityTab';
import { RamachandranTab } from './components/RamachandranTab';
import { NetworkTab } from './components/NetworkTab';
import { RankingTab } from './components/RankingTab';

function App() {
  const [activeTab, setActiveTab] = useState<TabID>('overview');

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'stability' && <StabilityTab />}
            {activeTab === 'ramachandran' && <RamachandranTab />}
            {activeTab === 'network' && <NetworkTab />}
            {activeTab === 'ranking' && <RankingTab />}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
