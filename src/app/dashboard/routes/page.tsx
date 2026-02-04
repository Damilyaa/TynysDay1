
"use client"

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { MOCK_ROUTES } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, MapPin, Search, Clock, ShieldCheck, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function RoutesPage() {
  const { user } = useAppStore();
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [searched, setSearched] = useState(false);
  const isPaid = user?.plan !== 'free';

  const handleSearch = () => {
    if (start && end) setSearched(true);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black">Clean Routes</h1>
        <p className="text-muted-foreground font-medium">Find paths with minimal air pollution exposure.</p>
      </header>

      <Card className="border-none shadow-lg">
        <CardContent className="p-4 space-y-4">
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Starting Point
            </Label>
            <Input 
              placeholder="e.g. Home or Current Location" 
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-destructive" />
              Destination
            </Label>
            <Input 
              placeholder="e.g. Work, Gym, or Address" 
              value={end}
              onChange={(e) => setEnd(e.target.value)}
            />
          </div>
          <Button className="w-full font-bold" onClick={handleSearch}>
            <Search className="w-4 h-4 mr-2" />
            Find Routes
          </Button>
        </CardContent>
      </Card>

      {!isPaid ? (
        <Card className="border-none shadow-xl bg-white/50 backdrop-blur-md relative overflow-hidden h-64 flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-50 z-0"></div>
          <div className="relative z-10 p-8 space-y-4">
            <Lock className="w-12 h-12 text-muted-foreground mx-auto opacity-30" />
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Routing for Pro users</h3>
              <p className="text-sm text-muted-foreground max-w-[250px]">Get clean route suggestions and exposure scores based on real-time pollution data.</p>
            </div>
            <Button asChild size="sm" className="font-black">
              <Link href="/dashboard/profile">Try Pro Features</Link>
            </Button>
          </div>
        </Card>
      ) : searched ? (
        <div className="space-y-4">
          <h2 className="text-lg font-bold">Suggested Routes</h2>
          {MOCK_ROUTES.map((route, i) => (
            <Card key={route.id} className={`border-none shadow-md overflow-hidden ${i === 1 ? 'ring-2 ring-primary' : ''}`}>
              <CardHeader className="p-4 flex flex-row items-center justify-between bg-muted/20">
                <div className="flex items-center gap-2">
                   {i === 0 ? <Zap className="w-4 h-4 text-orange-500" /> : <ShieldCheck className="w-4 h-4 text-primary" />}
                   <span className="font-bold">{i === 0 ? 'Fastest' : 'Cleanest'}</span>
                </div>
                <Badge variant={i === 1 ? 'default' : 'secondary'} className="font-black">
                  Score: {route.exposureScore}
                </Badge>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 font-bold">
                      <Clock className="w-4 h-4" />
                      {route.durationMin} min
                    </div>
                    <div className="text-muted-foreground font-medium">{route.distanceKm} km</div>
                  </div>
                  <Button size="sm" variant="outline">Start</Button>
                </div>
                <p className="text-xs text-muted-foreground italic font-medium">"{route.explanation}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center p-12 text-muted-foreground opacity-50">
          <MapPin className="w-12 h-12 mx-auto mb-2" />
          <p className="font-medium">Enter your start and end points to see routes.</p>
        </div>
      )}
    </div>
  );
}
