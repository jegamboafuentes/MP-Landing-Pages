import React from 'react';
import {
  Blocks,
  Bot,
  Braces,
  Building2,
  Cable,
  CalendarCheck,
  CalendarClock,
  CodeXml,
  ContactRound,
  Cpu,
  CreditCard,
  ListChecks,
  ListTree,
  Mail,
  MessageCircle,
  MessageSquare,
  MousePointerClick,
  Orbit,
  PenLine,
  Phone,
  Sparkles,
  Split,
  Store,
  Table2,
  User,
  Users,
  Waypoints,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  customers: Users,
  bookings: CalendarCheck,
  payments: CreditCard,
  spreadsheets: Table2,
  crm: ContactRound,
  apis: Braces,
  mcp: Cable,
  automation: Zap,
  custom: CodeXml,
  chatgpt: MessageSquare,
  claude: Sparkles,
  grok: Orbit,
  copilot: Bot,
  followup: MessageCircle,
  appointment: CalendarClock,
  request: ListChecks,
  'new-software': Blocks,
  'existing-software': Workflow,
  'example-0': Users,
  'example-1': CalendarCheck,
  'example-2': CreditCard,
  'example-3': CodeXml,
  'stage-business': Store,
  'stage-middle': Cpu,
  'stage-ai': Sparkles,
  'section-ways': Split,
  'section-connect': Waypoints,
  'section-demo': MousePointerClick,
  walkthrough: CalendarClock,
  'field-name': User,
  'field-company': Building2,
  'field-email': Mail,
  'field-interest': ListTree,
  'field-task': PenLine,
  'field-phone': Phone,
};

const sizes = {
  xs: { box: 'h-5 w-5 rounded-md', icon: 12 },
  sm: { box: 'h-8 w-8 rounded-lg', icon: 16 },
  md: { box: 'h-11 w-11 rounded-xl', icon: 20 },
};

interface NeonIconProps {
  name: string;
  size?: keyof typeof sizes;
  active?: boolean;
  className?: string;
}

export const NeonIcon: React.FC<NeonIconProps> = ({ name, size = 'md', active = false, className = '' }) => {
  const Icon = icons[name] ?? Sparkles;
  const spec = sizes[size];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center border text-cyan-100 ${spec.box} ${
        active
          ? 'border-cyan-300/80 bg-cyan-400/20 shadow-[0_0_16px_rgba(34,211,238,0.45)]'
          : 'border-fuchsia-400/40 bg-gradient-to-br from-cyan-400/10 to-fuchsia-500/10 shadow-[0_0_14px_rgba(217,70,239,0.22)]'
      } ${className}`}
    >
      <Icon size={spec.icon} strokeWidth={1.75} />
    </span>
  );
};
