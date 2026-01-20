'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const settingsNav = [
  { name: 'Profile', href: '/dashboard/settings' },
  { name: 'Billing', href: '/dashboard/settings/billing' },
  { name: 'Team', href: '/dashboard/settings/team' },
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences.</p>
      </div>
      
      <Tabs value={pathname} className="w-full">
        <TabsList>
            {settingsNav.map((item) => (
                <Link key={item.href} href={item.href} legacyBehavior passHref>
                    <TabsTrigger value={item.href}>{item.name}</TabsTrigger>
                </Link>
            ))}
        </TabsList>
      </Tabs>
      
      <div className="pt-2">
        {children}
      </div>
    </div>
  );
}
