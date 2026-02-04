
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
import { SensitivityLevel, CommuteMode, UserProfile } from '@/lib/types';
import Image from 'next/image';

export default function Onboarding() {
  const router = useRouter();
  const { saveUser } = useAppStore();
  const [step, setStep] = useState(1);
  const [city, setCity] = useState('');
  const [sensitivity, setSensitivity] = useState<SensitivityLevel>('medium');
  const [commute, setCommute] = useState<CommuteMode>('walk');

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
            <CardTitle className="text-3xl font-bold text-primary-foreground bg-primary/20 p-2 rounded-lg inline-block">BreatheEasy</CardTitle>
            <CardDescription className="text-lg mt-2 font-medium">Your personal clean air companion.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-muted-foreground">Monitor air quality, track your symptoms, and find the cleanest routes for your commute.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full h-12 text-lg" onClick={() => setStep(2)}>Get Started</Button>
          </CardFooter>
        </Card>
      )}

      {step === 2 && (
        <Card className="w-full shadow-xl">
          <CardHeader>
            <CardTitle>Where do you live?</CardTitle>
            <CardDescription>We'll use this to show your local air quality.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="city">City Name</Label>
              <Input 
                id="city" 
                placeholder="e.g. London, Almaty, New York" 
                value={city} 
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full h-12" disabled={!city} onClick={() => setStep(3)}>Next</Button>
          </CardFooter>
        </Card>
      )}

      {step === 3 && (
        <Card className="w-full shadow-xl">
          <CardHeader>
            <CardTitle>Personalize your experience</CardTitle>
            <CardDescription>Tell us about your sensitivity to air pollution.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>Sensitivity Level</Label>
              <RadioGroup value={sensitivity} onValueChange={(val) => setSensitivity(val as SensitivityLevel)} className="grid grid-cols-3 gap-2">
                <div>
                  <RadioGroupItem value="low" id="low" className="peer sr-only" />
                  <Label htmlFor="low" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer text-center">
                    <span className="font-bold">Low</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="medium" id="medium" className="peer sr-only" />
                  <Label htmlFor="medium" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer text-center">
                    <span className="font-bold">Medium</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="high" id="high" className="peer sr-only" />
                  <Label htmlFor="high" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer text-center">
                    <span className="font-bold">High</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>How do you usually commute?</Label>
              <Select value={commute} onValueChange={(val) => setCommute(val as CommuteMode)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select mode" />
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
          <CardFooter className="flex flex-col gap-2">
            <Button className="w-full h-12" onClick={handleFinish}>Start Breathing Easier</Button>
            <p className="text-xs text-center text-muted-foreground">You can start a 30-day Free Trial of our Paid features later.</p>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
