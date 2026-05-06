import React, { createContext, useContext, useState } from 'react';

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) throw new Error('useDashboard must be used within a DashboardProvider');
  return context;
};

export const DashboardProvider = ({ children }) => {
  const [salesData, setSalesData] = useState([]);
  const [marketingData, setMarketingData] = useState([]);
  const [customersData, setCustomersData] = useState([]);
  const [productsData, setProductsData] = useState([]);
  const [reportsData, setReportsData] = useState([]);
  const [complianceData, setComplianceData] = useState([]);
  const [theme, setTheme] = useState('navy'); // light, navy, black
  const [settings, setSettings] = useState({
    userName: 'John Doe',
    email: 'john@pulseiq.com',
    notifications: true,
    autoRefresh: true,
    compactMode: false
  });

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const uploadData = (type, data) => {
    switch (type) {
      case 'sales': setSalesData(data); break;
      case 'marketing': setMarketingData(data); break;
      case 'customers': setCustomersData(data); break;
      case 'products': setProductsData(data); break;
      case 'reports': setReportsData(data); break;
      case 'compliance': setComplianceData(data); break;
      default: console.warn('Unknown data type:', type);
    }
  };

  const clearData = (type) => {
    switch (type) {
      case 'sales': setSalesData([]); break;
      case 'marketing': setMarketingData([]); break;
      case 'customers': setCustomersData([]); break;
      case 'products': setProductsData([]); break;
      case 'reports': setReportsData([]); break;
      case 'compliance': setComplianceData([]); break;
      default: console.warn('Unknown data type:', type);
    }
  };

  return (
    <DashboardContext.Provider value={{
      salesData,
      marketingData,
      customersData,
      productsData,
      reportsData,
      complianceData,
      theme,
      setTheme,
      settings,
      updateSettings,
      uploadData,
      clearData
    }}>
      {children}
    </DashboardContext.Provider>
  );
};
