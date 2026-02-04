
"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SensitivityLevel, CommuteMode, UserProfile, Language } from '@/lib/types';
import Image from 'next/image';
import { translations } from '@/lib/translations';

export default function Onboarding() {
  const router = useRouter();
  const { saveUser } = useAppStore();
  const [step, setStep] = useState(1);
  const [lang, setLang] = useState<Language>('en');
  const [city, setCity] = useState('');
  const [sensitivity, setSensitivity] = useState<SensitivityLevel>('medium');
  const [commute, setCommute] = useState<CommuteMode>('walk');

  const t = translations[lang].onboarding;

  const handleFinish = () => {
    const newUser: UserProfile = {
      id: Math.random().toString(36).substring(7),
      city,
      sensitivityLevel: sensitivity,
      respiratoryConditions: [],
      defaultCommuteMode: commute,
      alertThresholdAQI: sensitivity === 'high' ? 100 : 150,
      preferredUnits: 'metric',
      plan: 'free',
      language: lang,
    };
    saveUser(newUser);
    router.push('/dashboard');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-8 max-w-lg mx-auto">
      {step === 1 && (
        <Card className="w-full border-none shadow-xl bg-white/80 backdrop-blur">
          <CardHeader className="text-center">
            <div className="mb-4 relative h-48 w-full rounded-lg overflow-hidden">
               <Image 
                src="https://picsum.photos/seed/air/600/400" 
                alt="Clean Air" 
                fill 
                className="object-cover"
                data-ai-hint="clean nature"
              />
            </div>
            <CardTitle className="text-3xl font-bold text-primary-foreground bg-primary/20 p-2 rounded-lg inline-block">{t.title}</CardTitle>
            <CardDescription className="text-lg mt-2 font-medium">{t.subtitle}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Select Language / Тіл таңдаңыз / Выберите язык</Label>
              <Select value={lang} onValueChange={(v) => setLang(v as Language)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="kk">Қазақша</SelectItem>
                  <SelectItem value="ru">Русский</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full h-12 text-lg" onClick={() => setStep(2)}>{t.start}</Button>
          </CardFooter>
        </Card>
      )}

      {step === 2 && (
        <Card className="w-full shadow-xl">
          <CardHeader>
            <CardTitle>{t.city}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="city">City Name</Label>
              <Input 
                id="city" 
                placeholder="e.g. Almaty, Astana, London" 
                value={city} 
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full h-12" disabled={!city} onClick={() => setStep(3)}>{t.next}</Button>
          </CardFooter>
        </Card>
      )}

      {step === 3 && (
        <Card className="w-full shadow-xl">
          <CardHeader>
            <CardTitle>{t.finish}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>{t.sensitivity}</Label>
              <RadioGroup value={sensitivity} onValueChange={(val) => setSensitivity(val as SensitivityLevel)} className="grid grid-cols-3 gap-2">
                {['low', 'medium', 'high'].map((level) => (
                   <div key={level}>
                    <RadioGroupItem value={level} id={level} className="peer sr-only" />
                    <Label htmlFor={level} className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer text-center capitalize">
                      <span className="font-bold">{level}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Commute Mode</Label>
              <Select value={commute} onValueChange={(val) => setCommute(val as CommuteMode)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="walk">Walk</SelectItem>
                  <SelectItem value="bike">Bike</SelectItem>
                  <SelectItem value="car">Car</SelectItem>
                  <SelectItem value="publicTransport">Public Transport</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full h-12" onClick={handleFinish}>{t.finish}</Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
