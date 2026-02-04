
"use client"

import { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { getMockCurrentAQI } from '@/lib/mock-data';
import { AQICard } from '@/components/AQICard';
import { getPersonalizedRecommendations, PersonalizedRecommendationsOutput } from '@/ai/flows/personalized-air-quality-recommendations';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, ArrowRight, Sparkles, Lock } from 'lucide-react';
import Link from 'next/link';

export default function HomeDashboard() {
  const { user, isLoading: storeLoading } = useAppStore();
  const [aqiData, setAqiData] = useState(getMockCurrentAQI(''));
  const [recommendations, setRecommendations] = useState<PersonalizedRecommendationsOutput | null>(null);
  const [recLoading, setRecLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setAqiData(getMockCurrentAQI(user.city));
    }
  }, [user]);

  useEffect(() => {
    async function fetchRecs() {
      if (!user) return;
      if (user.plan === 'free') return; // Only for trial/paid

      setRecLoading(true);
      try {
        const res = await getPersonalizedRecommendations({
          userProfile: {
            city: user.city,
            sensitivityLevel: user.sensitivityLevel,
            respiratoryConditions: user.respiratoryConditions,
            defaultCommuteMode: user.defaultCommuteMode,
          },
          airQualityIndex: aqiData.aqi,
          pollutants: aqiData.pollutants,
          locationActivity: "Residential, home activities",
          weatherConditions: "Sunny, light breeze",
        });
        setRecommendations(res);
      } catch (e) {
        console.error(e);
      } finally {
        setRecLoading(false);
      }
    }
    fetchRecs();
  }, [user, aqiData]);

  if (storeLoading || !user) return null;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-black">Hi, {user.name || 'Friend'} 👋</h1>
        <p className="text-muted-foreground font-medium">Here's your air quality for today.</p>
      </header>

      <AQICard data={aqiData} />

      {/* Personalized Risk Assessment - Paid Feature */}
      <Card className="border-none shadow-lg bg-secondary/20 relative overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-secondary-foreground" />
            AI Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          {user.plan === 'free' ? (
            <div className="flex flex-col items-center justify-center p-6 text-center space-y-4">
              <Lock className="w-10 h-10 text-muted-foreground opacity-30" />
              <div className="space-y-1">
                <p className="font-bold">Personalized recommendations are locked</p>
                <p className="text-xs text-muted-foreground">Upgrade to Paid or start a Free Trial to see custom health advice based on your conditions.</p>
              </div>
              <Button asChild size="sm" className="w-full font-bold">
                <Link href="/dashboard/profile">Try Free Trial</Link>
              </Button>
            </div>
          ) : recLoading ? (
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
              <div className="h-24 bg-muted rounded w-full mt-4"></div>
            </div>
          ) : recommendations ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold uppercase tracking-wider">Risk Level:</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-black uppercase text-white bg-risk-${recommendations.riskLevel.toLowerCase().replace(' ', '-')}`}>
                  {recommendations.riskLevel}
                </span>
              </div>
              <p className="text-sm italic text-muted-foreground">{recommendations.explanation}</p>
              <ul className="space-y-2">
                {recommendations.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm font-medium">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-primary-foreground" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Unable to load recommendations. Please check your connection.</p>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-1 text-left border-dashed" asChild>
          <Link href="/dashboard/routes">
            <div className="flex items-center justify-between w-full">
              <span className="font-black">Find Cleaner Route</span>
              <ArrowRight className="w-4 h-4" />
            </div>
            <p className="text-xs text-muted-foreground font-medium">Compare routes to minimize your PM2.5 exposure today.</p>
          </Link>
        </Button>
      </div>

      {user.plan === 'free' && (
        <Card className="bg-primary text-primary-foreground border-none">
          <CardContent className="p-4 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-black">BreatheBetter Pro</p>
              <p className="text-xs opacity-90">Unlock 72h forecast and health analytics.</p>
            </div>
            <Button variant="secondary" size="sm" className="font-bold shadow-lg" asChild>
              <Link href="/dashboard/profile">Upgrade</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
