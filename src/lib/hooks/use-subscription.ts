'use client';

import { useAuth } from '@/lib/auth';
import { PLANS, PlanId, Plan } from '@/lib/constants';

export function useSubscription() {
  const { user } = useAuth();
  const planId = user?.tier || 'free';
  const plan = PLANS[planId];
  const usage = user?.usage || { apiCalls: 0, storage: 0, teamMembers: 0 };

  const canUseFeature = (feature: string) => {
    return plan.features.includes(feature);
  };

  const setTier = (tier: PlanId) => {
    // This would typically be an API call to a billing provider
    // For now, we'll just update the mock user
    console.log(`User wants to change to ${tier} plan.`);
  };

  return {
    plan,
    usage,
    canUseFeature,
    setTier,
  };
}
