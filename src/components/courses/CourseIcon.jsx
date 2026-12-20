import {
  BarChart3,
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Landmark,
  Leaf,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  data: BarChart3,
  architecture: Building2,
  energy: Zap,
  ai: Cpu,
  code: Code2,
  business: Briefcase,
  environment: Leaf,
  policy: Landmark,
};

export function CourseIcon({ iconKey, className = 'h-4 w-4', strokeWidth = 1.6 }) {
  const Icon = ICON_MAP[iconKey] ?? BarChart3;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
