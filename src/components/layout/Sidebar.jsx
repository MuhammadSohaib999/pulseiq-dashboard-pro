import { cn } from '../../lib/utils';
import { 
  LayoutGrid, 
  Activity, 
  Megaphone, 
  Users, 
  Package, 
  FileText, 
  ShieldCheck, 
  Settings 
} from 'lucide-react';

const navItems = [
  { name: 'Overview', icon: LayoutGrid, id: 'overview' },
  { name: 'Sales & Revenue', icon: Activity, id: 'sales' },
  { name: 'Marketing', icon: Megaphone, id: 'marketing' },
  { name: 'Customers', icon: Users, id: 'customers' },
  { name: 'Products', icon: Package, id: 'products' },
  { name: 'Reports', icon: FileText, id: 'reports' },
  { name: 'Compliance', icon: ShieldCheck, id: 'compliance' },
];

export function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div className="w-64 h-screen fixed left-0 top-0 bg-primary text-textPrimary flex flex-col overflow-hidden border-r border-border/10">
      <div className="h-16 flex items-center px-6 border-b border-surface/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-accent flex items-center justify-center font-bold text-lg text-white">P</div>
          <span className="font-sans font-medium text-lg tracking-tight">PulseIQ</span>
        </div>
      </div>
      
      <div className="flex-1 py-6 px-4 space-y-1">
        <div className="text-xs font-medium text-textSecondary mb-4 px-2 uppercase tracking-wider">Main Menu</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors animate-very-fast text-sm font-medium",
                isActive 
                  ? "bg-accent text-white" 
                  : "text-textSecondary hover:bg-surface hover:text-textPrimary"
              )}
            >
              <Icon className="w-5 h-5" strokeWidth={1.5} />
              {item.name}
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-surface/10">
        <button 
          onClick={() => setActiveTab('settings')}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors animate-very-fast text-sm font-medium",
            activeTab === 'settings' ? "bg-accent text-white" : "text-textSecondary hover:bg-surface hover:text-textPrimary"
          )}
        >
          <Settings className="w-5 h-5" strokeWidth={1.5} />
          Settings
        </button>
      </div>
    </div>
  );
}
