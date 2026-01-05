
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { MOCK_MANPOWER } from '../constants';

const ManpowerMetrics: React.FC = () => {
  // Transform data for the chart
  const chartData = MOCK_MANPOWER.map(d => ({
    date: d.date.split('-').slice(1).join('/'),
    '土建班组': d.teams.find(t => t.name === '土建班组')?.count || 0,
    '机电班组': d.teams.find(t => t.name === '机电班组')?.count || 0,
    '管理': d.teams.find(t => t.name === '管理')?.count || 0,
  }));

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-slate-800">每日用工人数分布</h3>
        <select className="bg-slate-50 border border-slate-200 rounded-lg text-sm px-3 py-1 outline-none">
          <option>过去 7 天</option>
          <option>过去 30 天</option>
        </select>
      </div>
      <div className="h-full pb-10">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
            <Tooltip 
              contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} 
              cursor={{fill: '#f8fafc'}}
              labelFormatter={(label) => `日期: ${label}`}
            />
            <Legend verticalAlign="top" align="right" iconType="circle" />
            <Bar dataKey="土建班组" stackId="a" fill="#2563eb" radius={[0, 0, 0, 0]} />
            <Bar dataKey="机电班组" stackId="a" fill="#60a5fa" radius={[0, 0, 0, 0]} />
            <Bar dataKey="管理" stackId="a" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ManpowerMetrics;
