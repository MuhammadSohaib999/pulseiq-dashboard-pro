import { Moon, Sun, RefreshCw, Bell, Palette } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { useEffect } from 'react';
import { cn } from '../../lib/utils';

export function Header({ isRefreshing, lastRefreshed, onRefresh }) {
  const { theme, setTheme } = useDashboard();

  useEffect(() => {
    document.documentElement.className = '';
    if (theme === 'navy') document.documentElement.classList.add('theme-navy', 'dark');
    if (theme === 'black') document.documentElement.classList.add('theme-black', 'dark');
  }, [theme]);

  const toggleTheme = () => {
    if (theme === 'light') setTheme('navy');
    else if (theme === 'navy') setTheme('black');
    else setTheme('light');
  };

  return (
    <header className="h-16 border-b border-border bg-surface flex items-center justify-between px-8 sticky top-0 z-10 transition-colors animate-fast">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-medium text-textPrimary">
          Dashboard
        </h1>
        <div className="hidden md:flex items-center gap-2 text-xs text-textSecondary bg-border/50 px-3 py-1.5 rounded-full">
          <div className={cn("w-2 h-2 rounded-full", isRefreshing ? "bg-warning" : "bg-success")} />
          {isRefreshing ? 'Syncing...' : `Last updated: ${lastRefreshed.toLocaleTimeString()}`}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={onRefresh}
          className="p-2 text-textSecondary hover:text-textPrimary transition-colors rounded-full hover:bg-border/50"
          title="Manual refresh"
        >
          <RefreshCw className={cn("w-5 h-5", isRefreshing && "animate-spin")} strokeWidth={1.5} />
        </button>

        <button 
          className="p-2 text-textSecondary hover:text-textPrimary transition-colors rounded-full hover:bg-border/50 relative"
        >
          <Bell className="w-5 h-5" strokeWidth={1.5} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border border-surface dark:border-primary"></span>
        </button>

        <button 
          onClick={toggleTheme}
          className="p-2 text-textSecondary hover:text-textPrimary transition-colors rounded-full hover:bg-border/50 flex items-center gap-2"
          title="Change theme"
        >
          {theme === 'light' && <Sun className="w-5 h-5" strokeWidth={1.5} />}
          {theme === 'navy' && <Moon className="w-5 h-5" strokeWidth={1.5} />}
          {theme === 'black' && <Palette className="w-5 h-5 text-accent" strokeWidth={1.5} />}
          <span className="text-[10px] uppercase font-bold tracking-tighter hidden md:inline">{theme}</span>
        </button>

        <div className="w-8 h-8 rounded-full bg-accent text-surface flex items-center justify-center font-medium text-sm ml-2">
          JD
        </div>
      </div>
    </header>
  );
}
