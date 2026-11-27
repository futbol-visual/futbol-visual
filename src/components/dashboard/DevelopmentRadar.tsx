'use client';

import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { subject: 'Conocimiento Juego', A: 80, fullMark: 100 },
  { subject: 'Manejo Grupo', A: 70, fullMark: 100 },
  { subject: 'Liderazgo', A: 85, fullMark: 100 },
  { subject: 'Legado', A: 60, fullMark: 100 },
  { subject: 'Metodología', A: 75, fullMark: 100 },
  { subject: 'Gestión Emocional', A: 65, fullMark: 100 },
  { subject: 'Imagen Personal', A: 50, fullMark: 100 },
  { subject: 'Captación', A: 40, fullMark: 100 },
  { subject: 'Tecnología', A: 60, fullMark: 100 },
  { subject: 'Networking', A: 55, fullMark: 100 },
  { subject: 'Formación', A: 70, fullMark: 100 },
  { subject: 'Adaptabilidad', A: 65, fullMark: 100 },
];

export default function DevelopmentRadar() {
  return (
    <div className="w-full h-[400px] flex items-center justify-center relative">
      {/* Central Score Node - 'El Quesito Central' */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        <div className="text-center bg-black/80 backdrop-blur-xl p-4 rounded-full border border-white/10 shadow-[0_0_30px_rgba(34,220,118,0.15)]">
            <p className="text-3xl font-black text-fv-accent leading-none">752</p>
            <p className="text-[8px] text-gray-500 uppercase tracking-widest mt-1">XP Global</p>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#222" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#666', fontSize: 9, fontWeight: 700 }}
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          
          {/* Main Skill Polygon */}
          <Radar
            name="Progreso"
            dataKey="A"
            stroke="#22dc76"
            strokeWidth={3}
            fill="#22dc76"
            fillOpacity={0.2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
