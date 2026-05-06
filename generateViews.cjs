const fs = require('fs');
const views = [
  { name: 'SalesRevenue', icon: 'Activity', title: 'Sales & Revenue Data', text: 'Connect your CRM or payment gateway to visualize revenue metrics.' },
  { name: 'Marketing', icon: 'Megaphone', title: 'No Marketing Campaigns', text: 'Connect your ad platforms to track spend and ROAS.' },
  { name: 'Customers', icon: 'Users', title: 'No Customer Data', text: 'Import your customers via CSV or API to view churn and segments.' },
  { name: 'Products', icon: 'Package', title: 'Products Setup Pending', text: 'Add your product catalog to monitor product-specific sales.' },
  { name: 'Reports', icon: 'FileText', title: 'No Generated Reports', text: 'Create your first custom report to export data views.' },
  { name: 'Compliance', icon: 'ShieldCheck', title: 'Compliance Checks Pending', text: 'Run an initial compliance scan to see your status.' }
];

views.forEach(v => {
  const content = `import { EmptyState } from '../components/ui/EmptyState';
import { ${v.icon} } from 'lucide-react';

export function ${v.name}() {
  return (
    <div className="h-[calc(100vh-12rem)] flex items-center justify-center animate-fast fade-in">
      <EmptyState 
        icon={${v.icon}}
        headline="${v.title}"
        body="${v.text}"
        ctaText="Connect Integration"
      />
    </div>
  );
}
`;
  fs.writeFileSync('./src/views/' + v.name + '.jsx', content);
});
