import React from 'react';
import { Bell, FileSearch, GitCompare, Globe, ChevronRight, User } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', sublabel: 'Regulatory Alerts', icon: Bell },
  { id: 'audit', label: 'Document Audit', sublabel: 'Multilingual View', icon: FileSearch },
  { id: 'compare', label: 'Cross-Country Compare', sublabel: 'Clause Engine', icon: GitCompare },
];

export default function Sidebar({ activeView, onViewChange }) {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col min-h-screen flex-shrink-0">
      {/* Logo / Brand */}
      <div className="px-6 py-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-900 flex items-center justify-center">
            <Globe size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight leading-tight">RDTII Autopilot</h1>
            <p className="text-[10px] text-slate-500 tracking-wide uppercase mt-0.5">UN ESCAP · Digital Trade</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5">
        <p className="px-3 mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-600">
          Navigation
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 group ${
                    isActive
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                  }`}
                >
                  <Icon size={17} className={isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-400'} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium leading-tight">{item.label}</p>
                    <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{item.sublabel}</p>
                  </div>
                  {isActive && <ChevronRight size={14} className="text-slate-500 flex-shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile Block */}
      <div className="px-4 py-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center">
            <User size={16} className="text-slate-300" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-slate-200 truncate">Data Analyst</p>
            <p className="text-[10px] text-slate-500 truncate">analyst@unescap.org</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-slate-600 mt-3">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>System Online · Pipeline Active</span>
        </div>
      </div>
    </aside>
  );
}