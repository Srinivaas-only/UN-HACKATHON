import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import AuditView from './components/AuditView';
import CompareView from './components/CompareView';

const views = {
  dashboard: DashboardView,
  audit: AuditView,
  compare: CompareView,
};

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const ActiveViewComponent = views[activeView];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Persistent Left Sidebar */}
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <Header activeView={activeView} />

        {/* Scrollable View Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50">
          <ActiveViewComponent />
        </main>
      </div>
    </div>
  );
}