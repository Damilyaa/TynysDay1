
"use client"

import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { User, Bell, Shield, Trash2, Crown, Languages } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Language } from '@/lib/types';
import { translations } from '@/lib/translations';

export default function ProfilePage() {
  const { user, upgradePlan, deleteAccount, setLanguage } = useAppStore();
  const router = useRouter();
  const lang = user?.language || 'en';
  const t = translations[lang].profile;

  if (!user) return null;

  const handleTestNotification = () => {
    toast({
      title: "Test Alert",
      description: `BreatheEasy: AQI in ${user.city} is currently high (160).`,
    });
  };

  const handleDelete = () => {
    if (confirm("Are you sure?")) {
      deleteAccount();
      router.push('/onboarding');
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black">{t.title}</h1>
      </header>

      <Card className={`border-none shadow-xl ${user.plan === 'paid' ? 'bg-primary/20' : 'bg-black text-white'}`}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Crown className="w-6 h-6 text-primary" />
              {t.plan}
            </CardTitle>
            <Badge className="font-black uppercase">{user.plan}</Badge>
          </div>
        </CardHeader>
        <CardFooter>
           {user.plan === 'free' && (
             <Button className="w-full font-black bg-primary text-primary-foreground" onClick={() => upgradePlan('paid')}>
                Upgrade
             </Button>
           )}
        </CardFooter>
      </Card>

      <div className="space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Languages className="w-5 h-5" />
          {t.language}
        </h2>
        <Card className="border-none shadow-md">
          <CardContent className="p-4">
            <Select value={lang} onValueChange={(v) => setLanguage(v as Language)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="kk">Қазақша</SelectItem>
                <SelectItem value="ru">Русский</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Bell className="w-5 h-5" />
          {t.alert}
        </h2>
        <Card className="border-none shadow-md">
          <CardContent className="p-4 space-y-4">
            <div className="flex justify-between items-center">
              <Label className="font-bold">Push Notifications</Label>
              <Switch defaultChecked />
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
          Privacy
        </h2>
        <Card className="border-none shadow-md">
          <CardContent className="p-4">
            <Button variant="destructive" size="sm" className="w-full font-bold" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
