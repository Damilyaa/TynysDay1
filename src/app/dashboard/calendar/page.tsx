
"use client"

import { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, BarChart3, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { SymptomLog } from '@/lib/types';
import { getAirQualityInsightsAndTrends, AirQualityInsightsAndTrendsOutput } from '@/ai/flows/air-quality-insights-and-trends';
import { translations } from '@/lib/translations';

export default function CalendarPage() {
  const { user, symptoms, addSymptom } = useAppStore();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [severity, setSeverity] = useState([5]);
  const [type, setType] = useState<any>('cough');
  const [notes, setNotes] = useState('');
  const [open, setOpen] = useState(false);
  const [insights, setInsights] = useState<AirQualityInsightsAndTrendsOutput | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(false);

  const lang = user?.language || 'en';
  const t = translations[lang].calendar;
  const isPaid = user?.plan !== 'free';

  const handleSaveSymptom = () => {
    if (!date) return;
    const newLog: SymptomLog = {
      id: Math.random().toString(36).substring(7),
      date: date.toISOString().split('T')[0],
      severity: severity[0],
      symptomType: type,
      triggers: [],
      notes
    };
    addSymptom(newLog);
    setOpen(false);
  };

  useEffect(() => {
    async function fetchInsights() {
      if (!isPaid || symptoms.length === 0) return;
      setInsightsLoading(true);
      try {
        const res = await getAirQualityInsightsAndTrends({
          symptomLogs: symptoms.map(s => ({
            date: s.date,
            severity: s.severity,
            symptomType: s.symptomType,
            notes: s.notes
          })),
          airQualityReadings: [{ timestamp: new Date().toISOString(), aqi: 145 }],
          userSensitivity: user?.sensitivityLevel || 'medium',
          language: lang,
        });
        setInsights(res);
      } catch (e) {
        console.error(e);
      } finally {
        setInsightsLoading(false);
      }
    }
    fetchInsights();
  }, [isPaid, symptoms, user, lang]);

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black">{t.title}</h1>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="icon" className="rounded-full">
              <Plus className="w-6 h-6" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>{t.log}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Severity</Label>
                <Slider value={severity} onValueChange={setSeverity} max={10} step={1} />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cough">Cough</SelectItem>
                    <SelectItem value="breathlessness">Breathlessness</SelectItem>
                    <SelectItem value="headache">Headache</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes" />
            </div>
            <DialogFooter>
              <Button onClick={handleSaveSymptom} className="w-full">Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <Card className="border-none shadow-lg">
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </Card>

      {!isPaid ? (
        <Card className="p-6 bg-secondary/10">
          <p className="font-bold mb-4">Unlock AI Insights</p>
          <Button asChild className="w-full"><Link href="/dashboard/profile">Upgrade</Link></Button>
        </Card>
      ) : (
        <div className="space-y-4">
          <h2 className="text-lg font-bold">{t.insights}</h2>
          {insightsLoading ? (
             <div className="animate-pulse h-24 bg-muted rounded"></div>
          ) : insights ? (
            <div className="space-y-2">
              <p className="font-bold">{insights.correlationHint}</p>
              {insights.insights.map((insight, idx) => (
                <Card key={idx} className="p-4 bg-muted/30"><p className="text-sm">{insight}</p></Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">Keep logging to see insights.</p>
          )}
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-lg font-bold">{t.recent}</h2>
        <ScrollArea className="h-48">
          <div className="space-y-2">
            {symptoms.slice().reverse().map((log) => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                <div><p className="font-bold text-sm capitalize">{log.symptomType}</p></div>
                <Badge variant="outline">Sev: {log.severity}</Badge>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
