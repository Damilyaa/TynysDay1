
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
import { translations } from '@/lib/translations';

export default function HomeDashboard() {
  const { user, isLoading: storeLoading } = useAppStore();
  const [aqiData, setAqiData] = useState(getMockCurrentAQI(''));
  const [recommendations, setRecommendations] = useState<PersonalizedRecommendationsOutput | null>(null);
  const [recLoading, setRecLoading] = useState(false);

  const lang = user?.language || 'en';
  const t = translations[lang].dashboard;

  useEffect(() => {
    if (user) {
      setAqiData(getMockCurrentAQI(user.city));
    }
  }, [user]);

  useEffect(() => {
    async function fetchRecs() {
      if (!user || user.plan === 'free') return;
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
          locationActivity: "Residential",
          weatherConditions: "Sunny",
          language: lang,
        });
        setRecommendations(res);
      } catch (e) {
        console.error(e);
      } finally {
        setRecLoading(false);
      }
    }
    fetchRecs();
  }, [user, aqiData, lang]);

  if (storeLoading || !user) return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <p className="font-bold animate-pulse text-muted-foreground">Loading...</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-black">{t.welcome}, {user.name || (lang === 'en' ? 'Friend' : lang === 'ru' ? 'Друг' : 'Дос')} 👋</h1>
        <p className="text-muted-foreground font-medium">{t.currentAQI}</p>
      </header>

      <AQICard data={aqiData} lang={lang} />

      <Card className="border-none shadow-lg bg-secondary/20 relative overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-secondary-foreground" />
            {t.riskAssessment}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {user.plan === 'free' ? (
            <div className="flex flex-col items-center justify-center p-6 text-center space-y-4">
              <Lock className="w-10 h-10 text-muted-foreground opacity-30" />
              <p className="font-bold">{t.upgradeRequired}</p>
              <Button asChild size="sm" className="w-full font-bold">
                <Link href="/dashboard/profile">{t.upgrade}</Link>
              </Button>
            </div>
          ) : recLoading ? (
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
            </div>
          ) : recommendations ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-black uppercase text-white bg-risk-${recommendations.riskLevel.toLowerCase().replace(' ', '-')}`}>
                  {recommendations.riskLevel}
                </span>
              </div>
              <p className="text-sm italic text-muted-foreground">{recommendations.explanation}</p>
              <ul className="space-y-2">
                {recommendations.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm font-medium">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
