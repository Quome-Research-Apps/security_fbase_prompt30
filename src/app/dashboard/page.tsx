'use client';
import { UsageCard } from '@/components/dashboard/usage-card';
import { UpgradeNudge } from '@/components/dashboard/upgrade-nudge';
import { useAuth } from '@/lib/auth';
import { useSubscription } from '@/lib/hooks/use-subscription';
import { Zap, HardDrive, Users } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const { plan, usage } = useSubscription();

  if (!user) return null;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome, {user.name}!</h1>
        <p className="text-muted-foreground">Here&apos;s an overview of your account usage.</p>
      </div>

      <UpgradeNudge />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <UsageCard
          icon={<Zap className="h-4 w-4 text-muted-foreground" />}
          title="API Calls"
          usage={usage.apiCalls}
          limit={plan.limits.apiCalls}
          unit="calls"
        />
        <UsageCard
          icon={<HardDrive className="h-4 w-4 text-muted-foreground" />}
          title="Storage"
          usage={usage.storage}
          limit={plan.limits.storage}
          unit="GB"
        />
        <UsageCard
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
          title="Team Members"
          usage={usage.teamMembers}
          limit={plan.limits.teamMembers}
          unit="members"
          actionHref="/dashboard/settings/team"
          actionLabel="Manage Team"
        />
      </div>
    </div>
  );
}
