import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { RetailTransaction, KPI } from '../types';
import { TrendingUp, DollarSign, Package, AlertCircle } from 'lucide-react';

interface DashboardProps {
  data: RetailTransaction[];
}

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'];

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  // Calculate Metrics
  const kpi: KPI = useMemo(() => {
    const totalRevenue = data.reduce((sum, item) => sum + item.sales, 0);
    const totalProfit = data.reduce((sum, item) => sum + item.profit, 0);
    const totalOrders = data.length;
    return {
      totalRevenue,
      totalProfit,
      avgMargin: (totalProfit / totalRevenue) * 100,
      totalOrders
    };
  }, [data]);

  // Chart Data Preparation
  const categoryData = useMemo(() => {
    const agg: Record<string, { sales: number; profit: number }> = {};
    data.forEach(d => {
      if (!agg[d.category]) agg[d.category] = { sales: 0, profit: 0 };
      agg[d.category].sales += d.sales;
      agg[d.category].profit += d.profit;
    });
    return Object.keys(agg).map(k => ({
      name: k,
      Sales: agg[k].sales,
      Profit: agg[k].profit
    }));
  }, [data]);

  const monthlyTrend = useMemo(() => {
    const agg: Record<string, number> = {};
    data.forEach(d => {
      const month = d.date.substring(0, 7); // YYYY-MM
      agg[month] = (agg[month] || 0) + d.sales;
    });
    return Object.keys(agg).sort().map(k => ({
      name: k,
      Sales: agg[k]
    }));
  }, [data]);

  const regionData = useMemo(() => {
    const agg: Record<string, number> = {};
    data.forEach(d => {
      agg[d.region] = (agg[d.region] || 0) + d.profit;
    });
    return Object.keys(agg).map(k => ({
      name: k,
      value: agg[k]
    }));
  }, [data]);

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Revenue</p>
            <p className="text-2xl font-bold text-gray-900">${kpi.totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded-full">
            <DollarSign className="w-6 h-6 text-indigo-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Profit</p>
            <p className="text-2xl font-bold text-emerald-600">${kpi.totalProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-full">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Avg. Margin</p>
            <p className="text-2xl font-bold text-gray-900">{kpi.avgMargin.toFixed(1)}%</p>
          </div>
          <div className="p-3 bg-amber-50 rounded-full">
            <AlertCircle className="w-6 h-6 text-amber-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Orders</p>
            <p className="text-2xl font-bold text-gray-900">{kpi.totalOrders}</p>
          </div>
          <div className="p-3 bg-blue-50 rounded-full">
            <Package className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales & Profit by Category */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance by Category</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  cursor={{ fill: '#f3f4f6' }}
                />
                <Legend />
                <Bar dataKey="Sales" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Profit" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profit by Region (Pie) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Profit by Region</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={regionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {regionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Trend Row */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Sales Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                 contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }}
              />
              <Line type="monotone" dataKey="Sales" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
