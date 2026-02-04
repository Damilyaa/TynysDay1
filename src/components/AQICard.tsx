
"use client"

import { AirQualityReading, Language } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { translations } from '@/lib/translations';

interface AQICardProps {
  data: AirQualityReading;
  lang: Language;
}

export function AQICard({ data, lang }: AQICardProps) {
  const t = translations[lang].aqiCard;

  const getRiskLabel = (aqi: number) => {
    if (aqi <= 50) return { label: t.good, class: 'bg-green-500 text-white' };
    if (aqi <= 100) return { label: t.moderate, class: 'bg-yellow-500 text-black' };
    if (aqi <= 150) return { label: t.unhealthySensitive, class: 'bg-orange-500 text-white' };
    if (aqi <= 200) return { label: t.unhealthy, class: 'bg-red-500 text-white' };
    return { label: t.hazardous, class: 'bg-purple-900 text-white' };
  };

  const risk = getRiskLabel(data.aqi);

  return (
    <Card className="w-full border-none shadow-lg overflow-hidden relative">
      <div className={`absolute top-0 left-0 w-full h-2 ${risk.class.split(' ')[0]}`} />
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xl font-bold flex flex-col">
          <span>{data.city}</span>
          <span className="text-xs font-normal text-muted-foreground">{t.current}</span>
        </CardTitle>
        <Badge className={risk.class}>{risk.label}</Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-2 mb-6">
          <div className="text-6xl font-black tracking-tighter">{data.aqi}</div>
          <div className="text-sm font-bold text-muted-foreground mb-1">{t.aqi}</div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <PollutantItem label="PM2.5" value={data.pollutants.pm25} unit="µg/m³" />
          <PollutantItem label="PM10" value={data.pollutants.pm10} unit="µg/m³" />
          <PollutantItem label="O3" value={data.pollutants.o3} unit="ppm" />
        </div>

        <div className="mt-6 flex justify-between items-center text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
          <span>{t.lastUpdated}: {new Date(data.timestamp).toLocaleTimeString()}</span>
          <span className="px-2 py-0.5 bg-muted rounded">{t.realTime}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function PollutantItem({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <div className="flex flex-col p-2 bg-muted/30 rounded-lg">
      <span className="text-[10px] font-bold text-muted-foreground">{label}</span>
      <span className="text-sm font-bold">{value} <span className="text-[8px] opacity-70">{unit}</span></span>
    </div>
  );
}
