
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { getCashOutflow } from '../../services/api';
import { CashOutflow } from '../../types';

const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse h-full w-full bg-muted rounded-md"></div>
);

const CashOutflowChart: React.FC = () => {
    const [data, setData] = useState<CashOutflow[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const outflowData = await getCashOutflow();
            setData(outflowData);
            setLoading(false);
        };
        fetchData();
    }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cash Outflow Forecast</CardTitle>
        <CardDescription>Expected payments for the next 4 weeks.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full">
            {loading ? <LoadingSkeleton /> : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `$${(value as number / 1000)}k`} />
              <Tooltip
                cursor={{ fill: 'hsl(var(--muted))' }}
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                }}
              />
              <Bar dataKey="amount" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
            )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CashOutflowChart;
