'use client';

import { useState, useEffect } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Zap, AlertTriangle, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import { useSubscription } from '@/lib/hooks/use-subscription';
import { getPlanUpgradeRecommendation } from '@/ai/flows/plan-upgrade-recommendation';
import type { PlanUpgradeRecommendationOutput } from '@/ai/flows/plan-upgrade-recommendation';
import { Skeleton } from '../ui/skeleton';

const USAGE_THRESHOLD = 0.8;

export function UpgradeNudge() {
  const { plan, usage } = useSubscription();
  const [recommendation, setRecommendation] = useState<PlanUpgradeRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const usageMetrics = [
    { used: usage.apiCalls, limit: plan.limits.apiCalls },
    { used: usage.storage, limit: plan.limits.storage },
    { used: usage.teamMembers, limit: plan.limits.teamMembers },
  ];

  const shouldNudge = usageMetrics.some(metric => metric.used / metric.limit > USAGE_THRESHOLD);

  useEffect(() => {
    if (shouldNudge && !isLoading && !recommendation) {
      const fetchRecommendation = async () => {
        setIsLoading(true);
        try {
          const result = await getPlanUpgradeRecommendation({
            currentTier: plan.name as 'Free' | 'Pro' | 'Enterprise',
            apiCallsUsed: usage.apiCalls,
            apiCallLimit: plan.limits.apiCalls,
            storageUsedGB: usage.storage,
            storageLimitGB: plan.limits.storage,
            teamMembers: usage.teamMembers,
            teamMemberLimit: plan.limits.teamMembers,
            availableFeatures: plan.features,
          });
          setRecommendation(result);
        } catch (error) {
          console.error('Failed to get upgrade recommendation:', error);
          // Don't show an error to the user, just fail silently.
        } finally {
          setIsLoading(false);
        }
      };
      fetchRecommendation();
    }
  }, [shouldNudge, plan, usage, isLoading, recommendation]);

  if (!shouldNudge && !isLoading) {
    return null;
  }
  
  if (isLoading) {
    return (
        <div className="flex items-start space-x-4 rounded-lg border p-4">
            <Skeleton className="h-6 w-6 rounded-full" />
            <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
        </div>
    );
  }

  if (!recommendation) {
    return null;
  }

  return (
    <Alert className="bg-primary/5 border-primary/20">
      <Lightbulb className="h-4 w-4 text-primary" />
      <AlertTitle className="font-bold text-primary">{recommendation.upgradeRecommendation}</AlertTitle>
      <AlertDescription>
        {recommendation.reasoning}
        {recommendation.suggestedTier && (
          <div className="mt-3">
            <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/pricing">
                <Zap className="mr-2 h-4 w-4" />
                Upgrade to {recommendation.suggestedTier}
              </Link>
            </Button>
          </div>
        )}
      </AlertDescription>
    </Alert>
  );
}
