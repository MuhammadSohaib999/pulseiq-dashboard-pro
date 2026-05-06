import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { DataImport } from '../components/ui/DataImport';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, LineChart, Line, PieChart, Pie, AreaChart, Area } from 'recharts';
import { motion } from 'framer-motion';
import { EmptyState } from '../components/ui/EmptyState';
import { Package } from 'lucide-react';

export function Products() {
  const { productsData } = useDashboard();

  if (productsData.length === 0) {
    return (
      <div className="space-y-8 animate-fast fade-in">
        <div className="max-w-xl mx-auto">
          <DataImport type="products" label="Product Performance Data" />
        </div>
        <EmptyState 
          icon={Package}
          headline="No Products Data Found"
          body="Upload a CSV or JSON file above to see your analytics."
        />
      </div>
    );
  }

  const COLORS = ['#2563EB', '#1D9E75', '#EF9F27', '#E24B4A'];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-medium">Products</h2>
        <div className="w-64"><DataImport type="products" label="Update Products Data" /></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Product Performance</CardTitle></CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productsData}>
                <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text)' }} />
                <Bar dataKey="sales" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Revenue Contribution</CardTitle></CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productsData}>
                <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }} />
                <Bar dataKey="revenue" fill="#EF9F27" radius={[4, 4, 0, 0]} />
              </BarChart>            </ResponsiveContainer>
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
                  {Object.keys(productsData[0]).map(k => (
                    <th key={k} className="py-3 font-medium uppercase tracking-wider">{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {productsData.slice(0, 10).map((row, i) => (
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
