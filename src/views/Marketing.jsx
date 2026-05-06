import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { DataImport } from '../components/ui/DataImport';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, LineChart, Line, PieChart, Pie, AreaChart, Area } from 'recharts';
import { motion } from 'framer-motion';
import { EmptyState } from '../components/ui/EmptyState';
import { Megaphone } from 'lucide-react';

export function Marketing() {
  const { marketingData } = useDashboard();

  if (marketingData.length === 0) {
    return (
      <div className="space-y-8 animate-fast fade-in">
        <div className="max-w-xl mx-auto">
          <DataImport type="marketing" label="Marketing Channel Spend Data" />
        </div>
        <EmptyState 
          icon={Megaphone}
          headline="No Marketing Data Found"
          body="Upload a CSV or JSON file above to see your analytics."
        />
      </div>
    );
  }

  const COLORS = ['#2563EB', '#1D9E75', '#EF9F27', '#E24B4A'];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-medium">Marketing</h2>
        <div className="w-64"><DataImport type="marketing" label="Update Marketing Data" /></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Marketing Channel Spend</CardTitle></CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marketingData}>
                <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text)' }} />
                <Bar dataKey="spend" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>ROAS by Channel</CardTitle></CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={marketingData} dataKey="leads" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80}>
                  {marketingData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }} />
              </PieChart>            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Raw Data Table</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-textSecondary">
                  {Object.keys(marketingData[0]).map(k => (
                    <th key={k} className="py-3 font-medium uppercase tracking-wider">{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {marketingData.slice(0, 10).map((row, i) => (
                  <tr key={i} className="group hover:bg-surface/50 transition-colors animate-very-fast">
                    {Object.values(row).map((val, j) => (
                      <td key={j} className="py-3 text-textSecondary">{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
