import React from 'react';
import { Shield, FileText, Languages, BookOpen } from 'lucide-react';

const tierConfig = {
  1: {
    label: 'Tier 1: Official HTML',
    className: 'bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1',
    icon: Shield,
  },
  2: {
    label: 'Tier 2: Official PDF',
    className: 'bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1',
    icon: FileText,
  },
  3: {
    label: 'Tier 3: Unofficial Translation',
    className: 'bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1',
    icon: Languages,
  },
  4: {
    label: 'Tier 4: Guideline',
    className: 'bg-purple-100 text-purple-800 text-xs font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1',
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