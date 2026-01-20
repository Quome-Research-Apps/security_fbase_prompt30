'use server';
/**
 * @fileOverview Provides plan upgrade recommendations based on user feature usage.
 *
 * - getPlanUpgradeRecommendation - A function that generates a plan upgrade recommendation.
 * - PlanUpgradeRecommendationInput - The input type for the getPlanUpgradeRecommendation function.
 * - PlanUpgradeRecommendationOutput - The return type for the getPlanUpgradeRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PlanUpgradeRecommendationInputSchema = z.object({
  currentTier: z.enum(['Free', 'Pro', 'Enterprise']).describe('The user\'s current subscription tier.'),
  apiCallsUsed: z.number().describe('The number of API calls the user has made this month.'),
  apiCallLimit: z.number().describe('The API call limit for the user\'s current tier.'),
  storageUsedGB: z.number().describe('The amount of storage the user has used in GB.'),
  storageLimitGB: z.number().describe('The storage limit for the user\'s current tier in GB.'),
  teamMembers: z.number().describe('The number of team members in the user\'s team.'),
  teamMemberLimit: z.number().describe('The team member limit for the user\'s current tier.'),
  availableFeatures: z.array(z.string()).describe('The features available to the user on their current plan.'),
});
export type PlanUpgradeRecommendationInput = z.infer<typeof PlanUpgradeRecommendationInputSchema>;

const PlanUpgradeRecommendationOutputSchema = z.object({
  upgradeRecommendation: z.string().describe('A recommendation for the user to upgrade their plan, including the benefits of upgrading.'),
  suggestedTier: z.enum(['Pro', 'Enterprise']).optional().describe('The suggested tier to upgrade to.'),
  reasoning: z.string().describe('The reasoning behind the upgrade recommendation.'),
});
export type PlanUpgradeRecommendationOutput = z.infer<typeof PlanUpgradeRecommendationOutputSchema>;

export async function getPlanUpgradeRecommendation(input: PlanUpgradeRecommendationInput): Promise<PlanUpgradeRecommendationOutput> {
  return planUpgradeRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'planUpgradeRecommendationPrompt',
  input: {schema: PlanUpgradeRecommendationInputSchema},
  output: {schema: PlanUpgradeRecommendationOutputSchema},
  prompt: `You are a SaaS platform assistant that recommends plan upgrades to users based on their usage.

  Current Tier: {{{currentTier}}}
  API Calls Used: {{{apiCallsUsed}}} / {{{apiCallLimit}}}
  Storage Used: {{{storageUsedGB}}} GB / {{{storageLimitGB}}} GB
  Team Members: {{{teamMembers}}} / {{{teamMemberLimit}}}
  Available Features: {{#each availableFeatures}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Analyze the user's current usage and recommend a plan upgrade if they are approaching their limits or if upgrading would unlock significant benefits.
  Explain the reasoning behind your recommendation.
  Suggest either the 'Pro' or 'Enterprise' tier if an upgrade is recommended. Omit the suggestedTier if no upgrade is recommended.
`,
});

const planUpgradeRecommendationFlow = ai.defineFlow(
  {
    name: 'planUpgradeRecommendationFlow',
    inputSchema: PlanUpgradeRecommendationInputSchema,
    outputSchema: PlanUpgradeRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
