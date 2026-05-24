import React from 'react';
import { Shield, FileText, Languages, BookOpen } from 'lucide-react';

const tierConfig = {
  1: {
    label: 'Tier 1: Official HTML',
    className: 'bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs px-2.5 py-0.5 font-semibold rounded-full inline-flex items-center gap-1',
    icon: Shield,
  },
  2: {
    label: 'Tier 2: Official PDF',
    className: 'bg-blue-50 text-blue-700 border border-blue-200 text-xs px-2.5 py-0.5 font-semibold rounded-full inline-flex items-center gap-1',
    icon: FileText,
  },
  3: {
    label: 'Tier 3: Unofficial Translation',
    className: 'bg-amber-50 text-amber-700 border border-amber-200 text-xs px-2.5 py-0.5 font-semibold rounded-full inline-flex items-center gap-1',
    icon: Languages,
  },
  4: {
    label: 'Tier 4: Guideline',
    className: 'bg-purple-50 text-purple-700 border border-purple-200 text-xs px-2.5 py-0.5 font-semibold rounded-full inline-flex items-center gap-1',
    icon: BookOpen,
  },
};

export default function AuthorityBadge({ tier }) {
  const config = tierConfig[tier];
  if (!config) return null;
  const Icon = config.icon;
  return (
    <span className={config.className}>
      <Icon size={12} />
      {config.label}
    </span>
  );
}