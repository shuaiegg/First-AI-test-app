'use client'

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DailyStats } from '@/types/index';
import { format, parseISO } from 'date-fns';

interface Props {
  data: DailyStats[];
}

export const DailyGrowthChart: React.FC<Props> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
        <XAxis 
          dataKey="date" 
          tickFormatter={(str) => format(parseISO(str), 'MMM dd')}
          stroke="#666"
          fontSize={12}
          tickLine={false}
        />
        <YAxis 
          stroke="#666"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip 
          contentStyle={{ backgroundColor: '#191414', borderColor: '#333', borderRadius: '8px' }}
          itemStyle={{ color: '#fff' }}
          labelStyle={{ color: '#B3B3B3', marginBottom: '0.5rem' }}
          cursor={{ fill: 'rgba(255,255,255,0.05)' }}
        />
        <Legend wrapperStyle={{ paddingTop: '20px' }}/>
        <Bar dataKey="likes" name="New Likes" fill="#1DB954" radius={[4, 4, 0, 0]} />
        <Bar dataKey="comments" name="New Comments" fill="#3b82f6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};