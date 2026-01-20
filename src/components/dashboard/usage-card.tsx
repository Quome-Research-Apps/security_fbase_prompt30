import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

type UsageCardProps = {
  icon: React.ReactNode;
  title: string;
  usage: number;
  limit: number;
  unit: string;
  actionHref?: string;
  actionLabel?: string;
};

export function UsageCard({
  icon,
  title,
  usage,
  limit,
  unit,
  actionHref,
  actionLabel,
}: UsageCardProps) {
  const percentage = Math.round((usage / limit) * 100);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {usage.toLocaleString()} / {limit.toLocaleString()} {unit}
        </div>
        <div className="mt-2">
          <Progress value={percentage} />
          <p className="mt-1 text-xs text-muted-foreground">{percentage}% of your limit</p>
        </div>
      </CardContent>
      {actionHref && actionLabel && (
        <CardFooter>
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={actionHref}>
              {actionLabel} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
