import {
  Code2,
  Palette,
  TrendingUp,
  Briefcase,
  MessageSquare,
  Languages,
  Sparkles,
} from 'lucide-react';

const ICON_MAP = {
  Code2,
  Palette,
  TrendingUp,
  Briefcase,
  MessageSquare,
  Languages,
};

export default function CategoryIcon({ name, size = 20, className = '' }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon size={size} className={className} />;
}
