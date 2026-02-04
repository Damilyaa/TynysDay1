
"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calendar, Map, Wind, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/translations';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAppStore();
  const lang = user?.language || 'en';
  const t = translations[lang].nav;

  const navItems = [
    { href: '/dashboard', label: t.home, icon: Home },
    { href: '/dashboard/forecast', label: t.forecast, icon: Wind },
    { href: '/dashboard/routes', label: t.routes, icon: Map },
    { href: '/dashboard/calendar', label: t.calendar, icon: Calendar },
    { href: '/dashboard/profile', label: t.profile, icon: User },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1 pb-24 p-4 md:p-8 max-w-2xl mx-auto w-full">
        {children}
      </main>
      
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border flex justify-around items-center p-2 pb-6 md:pb-2 backdrop-blur-md bg-white/90 z-50 max-w-2xl mx-auto rounded-t-2xl">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
                isActive ? "text-primary-foreground bg-primary/20" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("w-6 h-6", isActive && "stroke-[3px]")} />
              <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
