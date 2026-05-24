import React, { useState } from 'react';
import {
  GitCompare,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  Clock,
  FileText,
} from 'lucide-react';
import AuthorityBadge from './AuthorityBadge';

export default function CompareView() {
  const [escalated, setEscalated] = useState(false);

  return (
    <div className="p-8 space-y-6 max-w-6xl">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Cross-Country Comparison</h3>
          <p className="text-sm text-slate-500 mt-1">
            Multi-country alignment matrix for digital trade regulation clauses.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock size={13} />
          Last updated: 13 May 2026, 09:30 SGT
        </div>
      </div>

      {/* Topic Header */}
      <div className="bg-white border border-slate-200 rounded-lg px-6 py-4 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
          <GitCompare size={18} className="text-blue-700" />
        </div>
        <div>
          <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-[0.15em]">Comparison Topic</p>
          <h4 className="text-base font-bold text-slate-900">Cross-border data transfer conditions</h4>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="w-full border-collapse">
          {/* Table Header */}
          <thead>
            <tr>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] w-44 bg-slate-50 border-b border-r border-slate-200">
                Aspect
              </th>
              <th className="px-6 py-4 text-center bg-slate-50 border-b border-r border-slate-200">
                <div className="flex flex-col items-center gap-1.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-100 text-red-700 text-xs font-bold">MY</span>
                  <span className="text-[11px] font-medium text-slate-500">Malaysia</span>
                </div>
              </th>
              <th className="px-6 py-4 text-center bg-slate-50 border-b border-r border-slate-200">
                <div className="flex flex-col items-center gap-1.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">SG</span>
                  <span className="text-[11px] font-medium text-slate-500">Singapore</span>
                </div>
              </th>
              <th className="px-6 py-4 text-center bg-slate-50 border-b border-slate-200">
                <div className="flex flex-col items-center gap-1.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">VN</span>
                  <span className="text-[11px] font-medium text-slate-500">Vietnam</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Transfer Conditions Row */}
            <tr>
              <td className="px-6 py-5 bg-slate-50 text-left border-b border-r border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em]">
                  Transfer<br />Conditions
                </span>
              </td>
              <td className="px-6 py-5 text-left border-b border-r border-slate-200">
                <p className="text-sm text-slate-800 leading-snug">
                  Transfer Impact Assessment required
                  <span className="block mt-1 text-xs text-amber-600 font-medium">(whitelist removed Apr 2025)</span>
                </p>
              </td>
              <td className="px-6 py-5 text-left border-b border-r border-slate-200">
                <p className="text-sm text-slate-800 leading-snug">
                  Standard contractual clauses + whitelist still active
                </p>
              </td>
              <td className="px-6 py-5 text-left border-b border-slate-200">
                <p className="text-sm text-slate-800 leading-snug">
                  Consent + Transfer Impact Assessment dossier required
                </p>
              </td>
            </tr>
            {/* Citation Row */}
            <tr>
              <td className="px-6 py-4 bg-slate-50 text-left border-b border-r border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em]">
                  Citation
                </span>
              </td>
              <td className="px-6 py-4 text-left border-b border-r border-slate-200">
                <div className="flex items-start gap-1.5">
                  <FileText size={12} className="text-slate-400 mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-mono text-slate-600">PDPA s.129 (amended)</span>
                </div>
              </td>
              <td className="px-6 py-4 text-left border-b border-r border-slate-200">
                <div className="flex items-start gap-1.5">
                  <FileText size={12} className="text-slate-400 mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-mono text-slate-600">PDPA s.26</span>
                </div>
              </td>
              <td className="px-6 py-4 text-left border-b border-slate-200">
                <div className="flex items-start gap-1.5">
                  <FileText size={12} className="text-slate-400 mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-mono text-slate-600">Decree 13/2023, Art 25 ¶2</span>
                </div>
              </td>
            </tr>
            {/* Authority Row */}
            <tr>
              <td className="px-6 py-4 bg-slate-50 text-left border-r border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em]">
                  Authority
                </span>
              </td>
              <td className="px-6 py-4 text-left border-r border-slate-200">
                <AuthorityBadge tier={4} />
              </td>
              <td className="px-6 py-4 text-left border-r border-slate-200">
                <AuthorityBadge tier={1} />
              </td>
              <td className="px-6 py-4 text-left">
                <AuthorityBadge tier={2} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* CONFLICT BANNER — the "Demo Moment" */}
      <div className="bg-red-50 border-l-4 border-red-600 p-5 rounded-r-lg">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
              <AlertTriangle size={16} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-red-800 uppercase tracking-wider">
                Conflict Detected
              </p>
              <p className="text-sm text-red-700 mt-1 leading-relaxed">
                Malaysia removed its whitelist <span className="font-semibold">Apr 2025</span> — Singapore's remains active.{' '}
                <span className="font-semibold">Compliance gap on the MY→SG corridor.</span>
              </p>
              <p className="text-xs text-red-500 mt-2 font-mono">
                Affected: PDPA s.129 (MY) vs PDPA s.26 (SG) — Cross-border transfer mechanism divergence
              </p>
            </div>
          </div>

          <div className="flex-shrink-0 ml-4">
            {escalated ? (
              <div className="flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded border border-emerald-200">
                <CheckCircle2 size={16} />
                <div>
                  <p className="text-xs font-bold">Escalated for Human Review</p>
                  <p className="text-[10px] text-emerald-600">Ticket #RDTII-2026-0417 created</p>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setEscalated(true)}
                className="bg-red-600 text-white hover:bg-red-700 rounded px-4 py-2 text-sm font-semibold transition-colors flex items-center gap-2"
              >
                <ShieldAlert size={15} />
                Escalate for Human Review
                <ArrowRight size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}