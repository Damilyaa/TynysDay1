
"use client"

import { useAppStore } from '@/lib/store';
import { getMockForecast } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { translations } from '@/lib/translations';

export default function ForecastPage() {
  const { user } = useAppStore();
  const lang = user?.language || 'en';
  const t = translations[lang].forecast;
  const isPaid = user?.plan !== 'free';
  const forecastLimit = isPaid ? 72 : 24;
  
  const data = getMockForecast(forecastLimit).map(d => ({
    time: new Date(d.timestamp).getHours() + ':00',
    aqi: d.aqi
  }));

  const chartConfig = {
    aqi: { label: 'AQI', color: 'hsl(var(--primary))' }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black">{t.title}</h1>
        <p className="text-muted-foreground font-medium">
          {t.showing.replace('{hours}', forecastLimit.toString())}
        </p>
      </header>

      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg">{t.trend}</CardTitle>
          <CardDescription>{t.description}</CardDescription>
        </CardHeader>
        <CardContent className="pl-0">
          <div className="h-64 w-full">
            <ChartContainer config={chartConfig}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} domain={[0, 'auto']} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area 
                  type="monotone" 
                  dataKey="aqi" 
                  stroke="hsl(var(--primary))" 
                  fillOpacity={1} 
                  fill="url(#colorAqi)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        <Card className="border-none shadow-md bg-secondary/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-secondary-foreground">{t.bestTime}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-2xl font-black">7:00 AM</p>
                <p className="text-xs text-muted-foreground">
                  {t.bestTimeDetail.replace('{aqi}', '42').replace('{label}', translations[lang].aqiCard.good)}
                </p>
              </div>
              <Badge variant="outline" className="border-secondary-foreground text-secondary-foreground">{t.recommended}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {!isPaid && (
        <Card className="border-none shadow-lg bg-black text-white p-6 space-y-4">
          <div className="space-y-2">
            <h3 className="text-xl font-bold">{t.upgradeTitle}</h3>
            <p className="text-sm opacity-80">{t.upgradeDesc}</p>
          </div>
          <Button asChild className="w-full bg-primary text-primary-foreground font-black hover:bg-primary/90">
            <Link href="/dashboard/profile">{t.unlockPro}</Link>
          </Button>
        </Card>
      )}
    </div>
  );
}
