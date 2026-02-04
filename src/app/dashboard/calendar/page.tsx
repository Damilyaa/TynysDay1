"use client"

import { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, BarChart3, Lock, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { SymptomLog } from '@/lib/types';
import { getAirQualityInsightsAndTrends, AirQualityInsightsAndTrendsOutput } from '@/ai/flows/air-quality-insights-and-trends';
import { getMockCurrentAQI } from '@/lib/mock-data';

export default function CalendarPage() {
  const { user, symptoms, addSymptom } = useAppStore();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [severity, setSeverity] = useState([5]);
  const [type, setType] = useState<any>('cough');
  const [notes, setNotes] = useState('');
  const [open, setOpen] = useState(false);
  const [insights, setInsights] = useState<AirQualityInsightsAndTrendsOutput | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(false);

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
          airQualityReadings: [
            { timestamp: new Date().toISOString(), aqi: 145 }
          ],
          userSensitivity: user?.sensitivityLevel || 'medium',
          respiratoryConditions: user?.respiratoryConditions
        });
        setInsights(res);
      } catch (e) {
        console.error(e);
      } finally {
        setInsightsLoading(false);
      }
    }
    fetchInsights();
  }, [isPaid, symptoms, user]);

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black">Calendar</h1>
          <p className="text-muted-foreground font-medium">Log and track your symptoms.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="icon" className="rounded-full shadow-lg">
              <Plus className="w-6 h-6" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm rounded-2xl">
            <DialogHeader>
              <DialogTitle>Log Symptom</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Severity (0-10)</Label>
                <div className="flex items-center gap-4">
                  <Slider value={severity} onValueChange={setSeverity} max={10} step={1} className="flex-1" />
                  <span className="font-black text-lg w-6">{severity[0]}</span>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Symptom Type</Label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cough">Cough</SelectItem>
                    <SelectItem value="breathlessness">Breathlessness</SelectItem>
                    <SelectItem value="wheezing">Wheezing</SelectItem>
                    <SelectItem value="headache">Headache</SelectItem>
                    <SelectItem value="eyeIrritation">Eye Irritation</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Notes</Label>
                <Input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Anything to add?" />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSaveSymptom} className="w-full font-bold">Save Log</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <Card className="border-none shadow-lg overflow-hidden">
        <CardContent className="p-2">
          <Calendar 
            mode="single" 
            selected={date} 
            onSelect={setDate} 
            className="w-full" 
            modifiers={{
              hasSymptom: symptoms.map(s => new Date(s.date))
            }}
            modifiersClassNames={{
              hasSymptom: "bg-primary/20 font-black"
            }}
          />
        </CardContent>
      </Card>

      {!isPaid ? (
        <Card className="border-none shadow-lg bg-secondary/10 p-6 space-y-4">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-secondary-foreground opacity-50" />
            <div className="space-y-1">
              <h3 className="font-black">Unlock AI Insights</h3>
              <p className="text-xs text-muted-foreground">Pro users get correlation analysis between AQI and symptoms.</p>
            </div>
          </div>
          <Button asChild size="sm" variant="outline" className="w-full border-secondary-foreground text-secondary-foreground font-bold">
            <Link href="/dashboard/profile">See Analytics</Link>
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Health Insights
          </h2>
          {insightsLoading ? (
             <Card className="border-none shadow-md animate-pulse p-8">
               <div className="h-4 bg-muted w-3/4 mb-2"></div>
               <div className="h-4 bg-muted w-1/2"></div>
             </Card>
          ) : insights ? (
            <div className="grid grid-cols-1 gap-4">
              <Card className="border-none shadow-md bg-white">
                <CardHeader className="pb-2">
                   <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Correlation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-bold">{insights.correlationHint}</p>
                </CardContent>
              </Card>
              
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest px-2">Key Discoveries</p>
                {insights.insights.map((insight, idx) => (
                  <Card key={idx} className="border-none shadow-sm p-4 bg-muted/30">
                     <p className="text-sm font-medium">{insight}</p>
                  </Card>
                ))}
              </div>

              {insights.worstDay && (
                <Card className="border-none shadow-sm p-4 bg-destructive/10">
                   <p className="text-xs font-bold uppercase text-destructive tracking-widest">Worst Day This Month</p>
                   <p className="text-lg font-black">{insights.worstDay}</p>
                </Card>
              )}
            </div>
          ) : (
            <Card className="border-none shadow-md p-8 text-center text-muted-foreground">
               <MessageSquare className="w-10 h-10 mx-auto mb-2 opacity-20" />
               <p className="font-medium text-sm">Not enough symptoms logged yet for AI to analyze trends. Keep logging!</p>
            </Card>
          )}
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-lg font-bold">Recent Logs</h2>
        <ScrollArea className="h-48 rounded-md border-none">
          <div className="space-y-2">
            {symptoms.length === 0 ? (
              <p className="text-sm text-center text-muted-foreground py-8">No symptoms logged yet.</p>
            ) : symptoms.slice().reverse().map((log) => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                <div>
                  <p className="font-bold text-sm capitalize">{log.symptomType}</p>
                  <p className="text-xs text-muted-foreground">{log.date}</p>
                </div>
                <Badge variant="outline" className="font-black">Sev: {log.severity}</Badge>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}