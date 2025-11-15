import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

interface OverviewCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  formatAsCurrency?: boolean;
}

const formatValue = (value: string | number, isCurrency: boolean) => {
    if (typeof value === 'number') {
        const options: Intl.NumberFormatOptions = {};
        if (isCurrency) {
            options.style = 'currency';
            options.currency = 'USD'; // Or a dynamic currency
        }
        return new Intl.NumberFormat('en-US', options).format(value);
    }
    return value;
}

const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse">
        <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
        <div className="h-8 bg-muted rounded w-1/2"></div>
    </div>
);

const OverviewCard: React.FC<OverviewCardProps> = ({ title, value, icon, formatAsCurrency = false }) => {
  const [loading, setLoading] = useState(true);

  // FIX: Replaced buggy and complex useEffect with a cleaner implementation.
  // The original logic had a type error when comparing `value` to `0` and did not 
  // correctly handle the loading state for placeholder values. This version correctly 
  // shows a loading skeleton when the value is a placeholder (0) and displays 
  // the value after a delay when it's loaded.
  useEffect(() => {
    const isPlaceholder = typeof value === 'number' && value === 0;

    if (isPlaceholder) {
      setLoading(true); // Stay in loading state for placeholder.
    } else {
      // If we have a real value, show it after a delay for better UX.
      const timer = setTimeout(() => setLoading(false), 700 + Math.random() * 500);
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {loading ? <LoadingSkeleton /> : <div className="text-2xl font-bold">{formatValue(value, formatAsCurrency)}</div>}
      </CardContent>
    </Card>
  );
};

export default OverviewCard;
