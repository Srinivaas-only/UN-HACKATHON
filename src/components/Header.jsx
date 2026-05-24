import React, { useState, useRef, useEffect } from 'react';
import { ShieldCheck, CheckCircle, XCircle, ChevronDown, AlertTriangle } from 'lucide-react';

export default function Header({ activeView }) {
  const [showGuarantee, setShowGuarantee] = useState(false);
  const dropdownRef = useRef(null);

  const viewTitles = {
    dashboard: 'Regulatory Alerts Dashboard',
    audit: 'Multilingual Extraction Audit',
    compare: 'Cross-Country Comparison Engine',
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowGuarantee(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 flex-shrink-0">
      {/* Left: View Title */}
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-semibold text-slate-800">{viewTitles[activeView]}</h2>
        <span className="text-xs text-slate-400 font-mono">/{activeView}</span>
      </div>

      {/* Right: Anti-Hallucination Guarantee Widget */}
      <div className="flex items-center gap-4">
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowGuarantee(!showGuarantee)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-150 border ${
              showGuarantee
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
            }`}
          >
            <ShieldCheck size={14} className={showGuarantee ? 'text-emerald-400' : 'text-emerald-500'} />
            <span>Anti-Hallucination Guarantee</span>
            <ChevronDown size={12} className={`transition-transform duration-150 ${showGuarantee ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Card */}
          {showGuarantee && (
            <div className="absolute right-0 top-12 w-[420px] bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden">
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-emerald-500" />
                  <h3 className="text-sm font-bold text-slate-900">Anti-Hallucination Engine</h3>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">System constraints enforced on every extraction and citation.</p>
              </div>

              {/* ALLOWED */}
              <div className="px-5 py-4 border-b border-slate-100">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-emerald-600 mb-3">Allowed Operations</p>
                <ul className="space-y-2.5">
                  {[
                    'Extract clauses verbatim from source documents',
                    'Cite article/section/paragraph with precision',
                    'State "not found" when no matching clause exists',
                    'Show original text alongside translation',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle size={14} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* NOT ALLOWED */}
              <div className="px-5 py-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-red-600 mb-3">Prohibited Operations</p>
                <ul className="space-y-2.5">
                  {[
                    'State legal positions not present in source text',
                    'Generate citations without verified source document',
                    'Paraphrase without showing original source text',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <XCircle size={14} className="text-red-500 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* User avatar */}
        <div className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center text-white text-xs font-bold">
          DA
        </div>
      </div>
    </header>
  );
}