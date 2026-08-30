import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface ConfidenceIndicatorProps {
  confidence: number;
}

export default function ConfidenceIndicator({ confidence }: ConfidenceIndicatorProps) {
  const percentage = Math.round(confidence * 100);
  
  const getConfidenceColor = () => {
    if (percentage >= 80) return 'text-green-600 dark:text-green-400';
    if (percentage >= 50) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getProgressColorClass = () => {
    if (percentage >= 80) return '[&>div]:bg-green-500';
    if (percentage >= 50) return '[&>div]:bg-yellow-500';
    return '[&>div]:bg-red-500';
  };

  const getConfidenceLabel = () => {
    if (percentage >= 80) return 'High Confidence';
    if (percentage >= 50) return 'Medium Confidence';
    return 'Low Confidence';
  };

  return (
    <Card className="min-w-[200px]">
      <CardContent className="pt-4 pb-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Confidence</span>
            <span className={cn('text-2xl font-bold', getConfidenceColor())}>{percentage}%</span>
          </div>
          <Progress value={percentage} className={cn('h-2', getProgressColorClass())} />
          <p className={cn('text-xs font-medium text-center', getConfidenceColor())}>
            {getConfidenceLabel()}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
