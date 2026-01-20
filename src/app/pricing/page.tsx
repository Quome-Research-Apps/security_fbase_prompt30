import { PricingCards } from '@/components/pricing/pricing-cards';

export default function PricingPage() {
  return (
    <div className="flex flex-col items-center py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">Our Pricing</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Choose the plan that&apos;s right for your business.
        </p>
      </div>
      <div className="mt-10 w-full max-w-6xl">
        <PricingCards />
      </div>
    </div>
  );
}
