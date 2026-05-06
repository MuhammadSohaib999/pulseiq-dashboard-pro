const fs = require('fs');
const views = [
  { name: 'Marketing', icon: 'Megaphone', type: 'marketing', label: 'Marketing Channel Spend', field: 'spend', secondaryChart: 'PieChart', secondaryData: 'ROAS by Channel', secondaryField: 'leads' },
  { name: 'Customers', icon: 'Users', type: 'customers', label: 'Customer Acquisition', field: 'value', secondaryChart: 'LineChart', secondaryData: 'Growth Trend', secondaryField: 'value' },
  { name: 'Products', icon: 'Package', type: 'products', label: 'Product Performance', field: 'sales', secondaryChart: 'BarChart', secondaryData: 'Revenue Contribution', secondaryField: 'revenue' },
  { name: 'Reports', icon: 'FileText', type: 'reports', label: 'Generated Reports', field: 'size', secondaryChart: 'AreaChart', secondaryData: 'Storage Usage', secondaryField: 'size' },
  { name: 'Compliance', icon: 'ShieldCheck', type: 'compliance', label: 'Compliance Audit Status', field: 'score', secondaryChart: 'BarChart', secondaryData: 'Audit History', secondaryField: 'score' }
];

views.forEach(v => {
  const content = "import React from 'react';\n" +
    "import { useDashboard } from '../context/DashboardContext';\n" +
    "import { DataImport } from '../components/ui/DataImport';\n" +
    "import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';\n" +
    "import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, LineChart, Line, PieChart, Pie, AreaChart, Area } from 'recharts';\n" +
    "import { motion } from 'framer-motion';\n" +
    "import { EmptyState } from '../components/ui/EmptyState';\n" +
    "import { " + v.icon + " } from 'lucide-react';\n\n" +
    "export function " + v.name + "() {\n" +
    "  const { " + v.type + "Data } = useDashboard();\n\n" +
    "  if (" + v.type + "Data.length === 0) {\n" +
    "    return (\n" +
    "      <div className=\"space-y-8 animate-fast fade-in\">\n" +
    "        <div className=\"max-w-xl mx-auto\">\n" +
    "          <DataImport type=\"" + v.type + "\" label=\"" + v.label + " Data\" />\n" +
    "        </div>\n" +
    "        <EmptyState \n" +
    "          icon={" + v.icon + "}\n" +
    "          headline=\"No " + v.name + " Data Found\"\n" +
    "          body=\"Upload a CSV or JSON file above to see your analytics.\"\n" +
    "        />\n" +
    "      </div>\n" +
    "    );\n" +
    "  }\n\n" +
    "  const COLORS = ['#2563EB', '#1D9E75', '#EF9F27', '#E24B4A'];\n\n" +
    "  return (\n" +
    "    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className=\"space-y-8\">\n" +
    "      <div className=\"flex items-center justify-between\">\n" +
    "        <h2 className=\"text-2xl font-medium\">" + v.name + "</h2>\n" +
    "        <div className=\"w-64\"><DataImport type=\"" + v.type + "\" label=\"Update " + v.name + " Data\" /></div>\n" +
    "      </div>\n\n" +
    "      <div className=\"grid grid-cols-1 lg:grid-cols-2 gap-6\">\n" +
    "        <Card>\n" +
    "          <CardHeader><CardTitle>" + v.label + "</CardTitle></CardHeader>\n" +
    "          <CardContent className=\"h-[300px]\">\n" +
    "            <ResponsiveContainer width=\"100%\" height=\"100%\">\n" +
    "              <BarChart data={" + v.type + "Data}>\n" +
    "                <XAxis dataKey=\"name\" stroke=\"#64748B\" fontSize={12} tickLine={false} axisLine={false} />\n" +
    "                <YAxis stroke=\"#64748B\" fontSize={12} tickLine={false} axisLine={false} />\n" +
    "                <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text)' }} />\n" +
    "                <Bar dataKey=\"" + v.field + "\" fill=\"#2563EB\" radius={[4, 4, 0, 0]} />\n" +
    "              </BarChart>\n" +
    "            </ResponsiveContainer>\n" +
    "          </CardContent>\n" +
    "        </Card>\n\n" +
    "        <Card>\n" +
    "          <CardHeader><CardTitle>" + v.secondaryData + "</CardTitle></CardHeader>\n" +
    "          <CardContent className=\"h-[300px]\">\n" +
    "            <ResponsiveContainer width=\"100%\" height=\"100%\">\n" +
    (v.secondaryChart === 'LineChart' ? 
      "              <LineChart data={" + v.type + "Data}>\n" +
      "                <XAxis dataKey=\"name\" stroke=\"#64748B\" fontSize={12} tickLine={false} axisLine={false} />\n" +
      "                <YAxis stroke=\"#64748B\" fontSize={12} tickLine={false} axisLine={false} />\n" +
      "                <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }} />\n" +
      "                <Line type=\"monotone\" dataKey=\"" + v.secondaryField + "\" stroke=\"#1D9E75\" strokeWidth={2} dot={{ r: 4 }} />\n" +
      "              </LineChart>" : 
      v.secondaryChart === 'PieChart' ? 
      "              <PieChart>\n" +
      "                <Pie data={" + v.type + "Data} dataKey=\"" + v.secondaryField + "\" nameKey=\"name\" cx=\"50%\" cy=\"50%\" innerRadius={60} outerRadius={80}>\n" +
      "                  {" + v.type + "Data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}\n" +
      "                </Pie>\n" +
      "                <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }} />\n" +
      "              </PieChart>" :
      v.secondaryChart === 'AreaChart' ? 
      "              <AreaChart data={" + v.type + "Data}>\n" +
      "                <XAxis dataKey=\"name\" stroke=\"#64748B\" fontSize={12} tickLine={false} axisLine={false} />\n" +
      "                <YAxis stroke=\"#64748B\" fontSize={12} tickLine={false} axisLine={false} />\n" +
      "                <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }} />\n" +
      "                <Area type=\"monotone\" dataKey=\"" + v.secondaryField + "\" stroke=\"#2563EB\" fill=\"#2563EB\" fillOpacity={0.1} />\n" +
      "              </AreaChart>" :
      "              <BarChart data={" + v.type + "Data}>\n" +
      "                <XAxis dataKey=\"name\" stroke=\"#64748B\" fontSize={12} tickLine={false} axisLine={false} />\n" +
      "                <YAxis stroke=\"#64748B\" fontSize={12} tickLine={false} axisLine={false} />\n" +
      "                <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }} />\n" +
      "                <Bar dataKey=\"" + v.secondaryField + "\" fill=\"#EF9F27\" radius={[4, 4, 0, 0]} />\n" +
      "              </BarChart>") +
    "            </ResponsiveContainer>\n" +
    "          </CardContent>\n" +
    "        </Card>\n" +
    "      </div>\n\n" +
    "      <Card>\n" +
    "        <CardHeader><CardTitle>Raw Data Table</CardTitle></CardHeader>\n" +
    "        <CardContent>\n" +
    "          <div className=\"overflow-x-auto\">\n" +
    "            <table className=\"w-full text-left text-sm\">\n" +
    "              <thead>\n" +
    "                <tr className=\"border-b border-border text-textSecondary\">\n" +
    "                  {Object.keys(" + v.type + "Data[0]).map(k => (\n" +
    "                    <th key={k} className=\"py-3 font-medium uppercase tracking-wider\">{k}</th>\n" +
    "                  ))}\n" +
    "                </tr>\n" +
    "              </thead>\n" +
    "              <tbody className=\"divide-y divide-border\">\n" +
    "                {" + v.type + "Data.slice(0, 10).map((row, i) => (\n" +
    "                  <tr key={i} className=\"group hover:bg-surface/50 transition-colors animate-very-fast\">\n" +
    "                    {Object.values(row).map((val, j) => (\n" +
    "                      <td key={j} className=\"py-3 text-textSecondary\">{val}</td>\n" +
    "                    ))}\n" +
    "                  </tr>\n" +
    "                ))}\n" +
    "              </tbody>\n" +
    "            </table>\n" +
    "          </div>\n" +
    "        </CardContent>\n" +
    "      </Card>\n" +
    "    </motion.div>\n" +
    "  );\n" +
    "}\n";
  fs.writeFileSync('./src/views/' + v.name + '.jsx', content);
});
