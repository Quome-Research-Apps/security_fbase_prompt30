export type PlanId = 'free' | 'pro' | 'enterprise';

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  description: string;
  limits: {
    apiCalls: number;
    storage: number;
    teamMembers: number;
  };
  features: string[];
  cta: string;
};

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    description: 'For individuals and small teams getting started.',
    limits: {
      apiCalls: 1000,
      storage: 1, // GB
      teamMembers: 1,
    },
    features: ['1,000 API Calls/mo', '1 GB Storage', '1 Team Member', 'Basic Support'],
    cta: 'Get Started',
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 20,
    description: 'For growing businesses that need more power.',
    limits: {
      apiCalls: 10000,
      storage: 10,
      teamMembers: 5,
    },
    features: ['10,000 API Calls/mo', '10 GB Storage', '5 Team Members', 'Priority Support', 'Advanced Analytics'],
    cta: 'Upgrade to Pro',
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise',
    price: 100,
    description: 'For large organizations with custom needs.',
    limits: {
      apiCalls: 100000,
      storage: 100,
      teamMembers: 50,
    },
    features: [
      '100,000 API Calls/mo',
      '100 GB Storage',
      '50 Team Members',
      'Dedicated Support',
      'Single Sign-On (SSO)',
    ],
    cta: 'Contact Sales',
  },
};
