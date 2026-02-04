
"use client"

import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { User, Bell, Shield, Trash2, Crown, Zap, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user, upgradePlan, deleteAccount } = useAppStore();
  const router = useRouter();

  if (!user) return null;

  const handleTestNotification = () => {
    toast({
      title: "Test Alert",
      description: `BreatheEasy: AQI in ${user.city} is currently high (160). High risk level detected.`,
    });
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete all your data? This cannot be undone.")) {
      deleteAccount();
      router.push('/onboarding');
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black">Settings</h1>
        <p className="text-muted-foreground font-medium">Manage your preferences and plan.</p>
      </header>

      {/* Subscription Card */}
      <Card className={`border-none shadow-xl ${user.plan === 'paid' ? 'bg-primary/20' : 'bg-black text-white'}`}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Crown className={`w-6 h-6 ${user.plan === 'paid' ? 'text-primary-foreground' : 'text-primary'}`} />
              Current Plan
            </CardTitle>
            <Badge className="font-black uppercase">{user.plan}</Badge>
          </div>
          <CardDescription className={user.plan === 'paid' ? 'text-primary-foreground opacity-70' : 'text-white/60'}>
            {user.plan === 'free' ? 'Unlock advanced analytics and 72h forecast.' : 'You have full access to all BreatheEasy features.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
           {user.plan === 'free' && (
             <div className="space-y-4">
               <ul className="space-y-2 text-sm font-medium">
                 <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> 72-hour forecast</li>
                 <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> AI Health Recommendations</li>
                 <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Clean Route Comparison</li>
                 <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Full Symptom Analytics</li>
               </ul>
             </div>
           )}
        </CardContent>
        <CardFooter>
           {user.plan === 'free' ? (
             <Button className="w-full font-black bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => upgradePlan('paid')}>
                Start 30-day Free Trial
             </Button>
           ) : user.plan === 'trial' ? (
             <Button className="w-full font-black" onClick={() => upgradePlan('paid')}>
                Go Pro Now
             </Button>
           ) : (
             <p className="text-xs font-bold text-center w-full uppercase tracking-widest opacity-60">Subscription active</p>
           )}
        </CardFooter>
      </Card>

      <div className="space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <User className="w-5 h-5" />
          User Profile
        </h2>
        <Card className="border-none shadow-md">
          <CardContent className="p-4 space-y-4">
            <div className="flex justify-between items-center">
              <Label className="font-bold">City</Label>
              <span className="font-medium">{user.city}</span>
            </div>
            <div className="flex justify-between items-center">
              <Label className="font-bold">Sensitivity</Label>
              <Badge variant="outline" className="capitalize">{user.sensitivityLevel}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Alert Settings
        </h2>
        <Card className="border-none shadow-md">
          <CardContent className="p-4 space-y-4">
            <div className="flex justify-between items-center">
              <div className="space-y-0.5">
                <Label className="font-bold">Push Notifications</Label>
                <p className="text-xs text-muted-foreground">Get alerted on dangerous air days.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex justify-between items-center">
              <Label className="font-bold">Threshold (AQI)</Label>
              <Badge variant="secondary">{user.alertThresholdAQI}</Badge>
            </div>
            <Button variant="outline" size="sm" className="w-full font-bold" onClick={handleTestNotification}>
              Test Notification
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Privacy & Data
        </h2>
        <Card className="border-none shadow-md">
          <CardContent className="p-4 space-y-4">
            <Button variant="destructive" size="sm" className="w-full font-bold" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete All Data
            </Button>
            <p className="text-[10px] text-center text-muted-foreground font-medium uppercase tracking-widest">
              BreatheEasy does not share your health data with third parties.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="h-12" />
    </div>
  );
}
