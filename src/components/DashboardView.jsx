import React from 'react';
import {
  CheckCircle2,
  FileText,
  Clock,
  Search,
  ShieldAlert,
  Activity,
  Bell,
  Zap,
  ExternalLink,
} from 'lucide-react';
import AuthorityBadge from './AuthorityBadge';

const stats = [
  { label: 'Documents Scanned Today', value: '142', sub: 'Across 40+ country portals', icon: Search, color: 'text-blue-700', bg: 'bg-blue-50' },
  { label: 'Updates Detected', value: '1', sub: 'Requires review', icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'System State', value: 'Operational', sub: 'All crawlers active', icon: Zap, color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

export default function DashboardView() {
  return (
    <div className="p-8 space-y-8 max-w-5xl">
      {/* Page Header */}
      <div>
        <h3 className="text-2xl font-bold text-slate-900">Daily Regulatory Alerts</h3>
        <p className="text-sm text-slate-500 mt-1">
          Automated monitoring of digital trade regulation changes across ASEAN jurisdictions.
        </p>
      </div>

      {/* Volume Stats */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg border border-slate-200 p-5 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <Icon size={18} className={stat.color} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 leading-none">{stat.value}</p>
                <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                <p className={`text-[10px] mt-0.5 ${stat.color} font-medium`}>{stat.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alert Feed Header */}
      <div className="flex items-center gap-2">
        <Bell size={15} className="text-slate-400" />
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Alert Feed</span>
      </div>

      {/* Critical Alert Card */}
      <div className="bg-white border border-red-200 rounded-lg overflow-hidden">
        {/* Card Header */}
        <div className="bg-red-50 border-b border-red-200 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center">
              <ShieldAlert size={14} className="text-white" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-red-700">High Priority Alert</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
              <Clock size={12} />
              13 May 2026 · 09:14 SGT
            </span>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
              <CheckCircle2 size={10} />
              Caught within 24 hours of official publication
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="px-6 py-5">
          {/* Metadata Row */}
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center bg-blue-50 text-blue-700 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-blue-200">
              Pillar: P6 Cross-border data flows
            </span>
            <AuthorityBadge tier={4} />
          </div>

          {/* Title */}
          <h4 className="text-lg font-bold text-slate-900 mb-3">
            <span className="text-red-600">●</span> Malaysia · PDPA cross-border rule changed
          </h4>

          {/* Content */}
          <p className="text-sm text-slate-700 leading-relaxed">
            The historic whitelist regime has been <strong className="text-slate-900">REMOVED</strong>. It is completely replaced with a mandatory Transfer Impact Assessment requirement.
          </p>

          {/* Citation Footnote Box */}
          <div className="mt-5 bg-slate-100 border border-slate-200 rounded p-3">
            <div className="flex items-start gap-2">
              <FileText size={13} className="text-slate-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-mono text-slate-600">
                  Source: PDPA s.129 (amended) · CBPDT Guidelines, April 2025, Paragraph 7
                </p>
                <p className="text-xs font-mono text-slate-400 mt-1 flex items-center gap-1">
                  <ExternalLink size={10} />
                  URL: pdp.gov.my/cbpdt-guidelines-2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Muted Alerts */}
      <div className="space-y-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400 mb-2">No Action Required</p>

        {[
          { country: 'Thailand', code: 'TH', color: 'bg-red-50 text-red-600', text: 'PDPA amendments — no changes detected this cycle.' },
          { country: 'Singapore', code: 'SG', color: 'bg-blue-50 text-blue-600', text: 'PDPA — no new amendments since Jan 2025.' },
          { country: 'Indonesia', code: 'ID', color: 'bg-amber-50 text-amber-600', text: 'GR 71/2019 — stable, no updates detected.' },
        ].map((alert) => (
          <div
            key={alert.country}
            className="bg-white border border-slate-200 rounded-lg px-5 py-3 flex items-center gap-4 opacity-50 hover:opacity-80 transition-opacity"
          >
            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-[10px] font-bold ${alert.color}`}>
              {alert.code}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-600">
                <span className="font-medium">{alert.country}:</span> {alert.text}
              </p>
            </div>
            <CheckCircle2 size={14} className="text-slate-300 flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}