import { useState } from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { Layout } from './components/layout/Layout';
import { useAutoRefresh } from './hooks/useAutoRefresh';

// Views
import { Overview } from './views/Overview';
import { SalesRevenue } from './views/SalesRevenue';
import { Marketing } from './views/Marketing';
import { Customers } from './views/Customers';
import { Products } from './views/Products';
import { Reports } from './views/Reports';
import { Compliance } from './views/Compliance';
import { Settings } from './views/Settings';

function AppContent() {
  const { settings } = useDashboard();
  const [activeTab, setActiveTab] = useState('overview');
  const { isRefreshing, lastRefreshed, triggerRefresh } = useAutoRefresh(30000, settings.autoRefresh);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview isRefreshing={isRefreshing} />;
      case 'sales':
        return <SalesRevenue />;
      case 'marketing':
        return <Marketing />;
      case 'customers':
        return <Customers />;
      case 'products':
        return <Products />;
      case 'reports':
        return <Reports />;
      case 'compliance':
        return <Compliance />;
      case 'settings':
        return <Settings />;
      default:
        return <Overview isRefreshing={isRefreshing} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      isRefreshing={isRefreshing}
      lastRefreshed={lastRefreshed}
      onRefresh={triggerRefresh}
      compactMode={settings.compactMode}
    >
      <div className="animate-very-fast fade-in">
        {renderActiveTab()}
      </div>
    </Layout>
  );
}

function App() {
  return (
    <DashboardProvider>
      <AppContent />
    </DashboardProvider>
  );
}

export default App;
