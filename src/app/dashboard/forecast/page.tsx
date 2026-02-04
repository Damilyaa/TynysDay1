
"use client"

import { useAppStore } from '@/lib/store';
import { getMockForecast } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ForecastPage() {
  const { user } = useAppStore();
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
        <h1 className="text-2xl font-black">Forecast</h1>
        <p className="text-muted-foreground font-medium">
          {isPaid ? 'Showing next 72 hours' : 'Showing next 24 hours'}
        </p>
      </header>

      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg">AQI Trend</CardTitle>
          <CardDescription>Estimated air quality levels</CardDescription>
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
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-secondary-foreground">Best Outdoor Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-2xl font-black">7:00 AM</p>
                <p className="text-xs text-muted-foreground">Forecast AQI will be around 42 (Good).</p>
              </div>
              <Badge variant="outline" className="border-secondary-foreground text-secondary-foreground">Recommended</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {!isPaid && (
        <Card className="border-none shadow-lg bg-black text-white p-6 space-y-4">
          <div className="space-y-2">
            <h3 className="text-xl font-bold">Want a longer view?</h3>
            <p className="text-sm opacity-80">Paid users get a 72-hour forecast to plan their weekend activities and travel.</p>
          </div>
          <Button asChild className="w-full bg-primary text-primary-foreground font-black hover:bg-primary/90">
            <Link href="/dashboard/profile">Unlock Pro Features</Link>
          </Button>
        </Card>
      )}
    </div>
  );
}
