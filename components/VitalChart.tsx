
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { VitalLog } from '../types';

interface VitalChartProps {
  data: VitalLog[];
  vitals: { key: keyof VitalLog; name: string; color: string }[];
}

const VitalChart: React.FC<VitalChartProps> = ({ data, vitals }) => {
  return (
    <div className="h-64 w-full bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="timestamp" 
            tick={{fontSize: 12}} 
            stroke="#64748b"
          />
          <YAxis 
            tick={{fontSize: 12}} 
            stroke="#64748b" 
            domain={['auto', 'auto']} 
          />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend />
          {vitals.map(v => (
            <Line
              key={v.key as string}
              type="monotone"
              dataKey={v.key as string}
              name={v.name}
              stroke={v.color}
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VitalChart;
