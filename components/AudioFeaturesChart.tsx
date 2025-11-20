'use client'

import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { AudioFeatures } from '../types';

interface AudioFeaturesChartProps {
  features: AudioFeatures;
}

export const AudioFeaturesChart: React.FC<AudioFeaturesChartProps> = ({ features }) => {
  const data = [
    { subject: 'Danceability', A: features.danceability, fullMark: 1 },
    { subject: 'Energy', A: features.energy, fullMark: 1 },
    { subject: 'Valence', A: features.valence, fullMark: 1 },
    { subject: 'Acousticness', A: features.acousticness, fullMark: 1 },
    { subject: 'Instrumental', A: features.instrumentalness, fullMark: 1 },
    { subject: 'Liveness', A: features.liveness, fullMark: 1 },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-spotify-black border border-white/20 p-2 rounded shadow-xl">
          <p className="text-white font-medium">{`${payload[0].payload.subject} : ${(payload[0].value * 100).toFixed(0)}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-[300px] sm:h-[400px] bg-spotify-light rounded-xl p-4 relative overflow-hidden">
       <div className="absolute top-4 left-4 z-10">
         <h3 className="text-lg font-bold text-white">Audio Profile</h3>
         <p className="text-xs text-spotify-gray">Sonic characteristics (0-100%)</p>
       </div>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="55%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#333" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#B3B3B3', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 1]} tick={false} axisLine={false} />
          <Radar
            name="Audio Features"
            dataKey="A"
            stroke="#1DB954"
            strokeWidth={2}
            fill="#1DB954"
            fillOpacity={0.4}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};