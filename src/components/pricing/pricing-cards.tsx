'use client';

import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useAuth } from '@/lib/auth';
import { PLANS, Plan, PlanId } from '@/lib/constants';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';


export function PricingCards() {
  const { user, setTier, loading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleChoosePlan = (planId: PlanId) => {
    if (!user) {
      router.push('/signup');
      return;
    }
    setTier(planId);
    toast({
        title: "Plan Changed!",
        description: `You are now on the ${PLANS[planId].name} plan.`,
    });
  };

  const planOrder: PlanId[] = ['free', 'pro', 'enterprise'];
  const userPlanIndex = user ? planOrder.indexOf(user.tier) : -1;

  return (
    <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
      {planOrder.map((planId, index) => {
        const plan = PLANS[planId];
        const isCurrentPlan = user?.tier === plan.id;
        const isUpgrade = userPlanIndex !== -1 && index > userPlanIndex;
        const isDowngrade = userPlanIndex !== -1 && index < userPlanIndex;

        return (
          <Card
            key={plan.id}
            className={cn(
              'flex flex-col',
              isCurrentPlan ? 'border-primary ring-2 ring-primary' : ''
            )}
          >
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="mb-6">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                variant={isCurrentPlan ? 'outline' : 'default'}
                disabled={isCurrentPlan || loading}
                onClick={() => handleChoosePlan(plan.id as PlanId)}
              >
                {isCurrentPlan
                  ? 'Current Plan'
                  : isUpgrade
                  ? 'Upgrade'
                  : isDowngrade
                  ? 'Downgrade'
                  : plan.price === 0
                  ? 'Get Started'
                  : 'Choose Plan'}
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
