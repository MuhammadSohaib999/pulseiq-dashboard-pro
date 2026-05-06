import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip } from 'recharts';
import { kpiData, trafficData, expenseData, funnelData, ctrData } from '../data/mockData';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  }
};

export function Overview({ isRefreshing }) {
  const COLORS = ['#2563EB', '#1D9E75', '#EF9F27', '#E24B4A'];

  const renderKPI = (key, data) => (
    <motion.div key={key} variants={itemVariants}>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-textSecondary">{data.label}</CardTitle>
        </CardHeader>
        <CardContent className="flex items-end justify-between">
          <div>
            {isRefreshing ? (
              <Skeleton className="h-8 w-24 mb-2" />
            ) : (
              <div className="text-2xl font-mono font-medium text-textPrimary">
                {data.value}
              </div>
            )}
            <div className="flex items-center text-xs mt-1">
              {data.trend.startsWith('+') ? (
                <ArrowUpRight className="w-3 h-3 text-success mr-1" />
              ) : (
                <ArrowDownRight className="w-3 h-3 text-danger mr-1" />
              )}
              <span className={data.trend.startsWith('+') ? 'text-success' : 'text-danger'}>
                {data.trend}
              </span>
              <span className="text-textSecondary ml-1">vs last month</span>
            </div>
          </div>
          
          <div className="w-24 h-12">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trafficData.slice(0, 5)}>
                <Line 
                  type="monotone" 
                  dataKey="visitors" 
                  stroke={data.trend.startsWith('+') ? '#1D9E75' : '#E24B4A'} 
                  strokeWidth={2} 
                  dot={false} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(kpiData).map(([key, data]) => renderKPI(key, data))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Line Chart */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Traffic Overview</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px] min-w-0">
              {isRefreshing ? (
                <Skeleton className="w-full h-full" />
              ) : (
                <div className="w-full h-full">
                  <ResponsiveContainer width="99%" height="100%">
                    <LineChart data={trafficData}>
                      <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid #E2E8F0', boxShadow: 'none' }} />
                      <Line type="monotone" dataKey="visitors" stroke="#2563EB" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="pageViews" stroke="#1D9E75" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Expenses Donut Chart */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Expenses Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px] min-w-0">
              {isRefreshing ? (
                <Skeleton className="w-full h-full" />
              ) : (
                <div className="w-full h-full">
                  <ResponsiveContainer width="99%" height="100%">
                    <PieChart>
                      <Pie
                        data={expenseData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {expenseData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '12px', border: '0.5px solid #E2E8F0', boxShadow: 'none' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Conversion Funnel */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Conversion Funnel</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px] min-w-0">
              {isRefreshing ? (
                <Skeleton className="w-full h-full" />
              ) : (
                <div className="w-full h-full">
                  <ResponsiveContainer width="99%" height="100%">
                    <BarChart data={funnelData} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: '0.5px solid #E2E8F0', boxShadow: 'none' }} />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                        {funnelData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* CTR Bar Chart */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Click-Through Rate</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px] min-w-0">
              {isRefreshing ? (
                <Skeleton className="w-full h-full" />
              ) : (
                <div className="w-full h-full">
                  <ResponsiveContainer width="99%" height="100%">
                    <BarChart data={ctrData}>
                      <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                      <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: '0.5px solid #E2E8F0', boxShadow: 'none' }} />
                      <Bar dataKey="ctr" fill="#2563EB" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
