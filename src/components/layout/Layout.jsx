import { Sidebar } from './Sidebar';
import { Header } from './Header';

import { cn } from '../../lib/utils';

export function Layout({ children, activeTab, setActiveTab, isRefreshing, lastRefreshed, onRefresh, compactMode }) {
  return (
    <div className="min-h-screen bg-primary transition-colors animate-fast text-textPrimary font-sans flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Header 
          isRefreshing={isRefreshing} 
          lastRefreshed={lastRefreshed} 
          onRefresh={onRefresh} 
        />
        <main className={cn(
          "flex-1 overflow-auto transition-all duration-150",
          compactMode ? "p-4" : "p-8"
        )}>
          <div className={cn(
            "mx-auto transition-all duration-150",
            compactMode ? "max-w-[100%]" : "max-w-7xl"
          )}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
