import { 
  LayoutDashboard, 
  Target, 
  BarChart3, 
  Database, 
  PlayCircle, 
  Sparkles, 
  Bell, 
  Shield, 
  Settings,
  ChevronLeft,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/' },
  { icon: Target, label: 'Traces', path: '/traces' },
  { icon: BarChart3, label: 'Evaluation', path: '/evaluation' },
  { icon: Database, label: 'Datasets', path: '/datasets' },
  { icon: PlayCircle, label: 'Playground', path: '/playground' },
  { icon: Sparkles, label: 'AI Agents', path: '/ai-agents' },
  { icon: Shield, label: 'Governance', path: '/governance' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border z-50 transition-all duration-300",
        collapsed ? "w-16" : "w-56"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
          <Zap className="w-4 h-4 text-primary" />
        </div>
        {!collapsed && (
          <div className="flex flex-col animate-fade-in">
            <span className="font-semibold text-foreground text-sm">LLM Ops</span>
            <span className="text-xs text-muted-foreground">Platform</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="p-3 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={cn(
              "sidebar-item w-full",
              location.pathname === item.path && "sidebar-item-active"
            )}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            {!collapsed && <span className="text-sm animate-fade-in">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-sidebar-border">
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            {!collapsed && <span>System Health</span>}
            {!collapsed && <span className="ml-auto text-primary">Operational</span>}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Target className="w-3 h-3" />
            {!collapsed && <span>Active Traces</span>}
            {!collapsed && <span className="ml-auto text-primary">1,247</span>}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Shield className="w-3 h-3" />
            {!collapsed && <span>Policy Violations</span>}
            {!collapsed && <span className="ml-auto text-primary">0</span>}
          </div>
        </div>
      </div>

      {/* Collapse button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary transition-colors"
      >
        <ChevronLeft className={cn("w-4 h-4 text-muted-foreground transition-transform", collapsed && "rotate-180")} />
      </button>
    </aside>
  );
}
