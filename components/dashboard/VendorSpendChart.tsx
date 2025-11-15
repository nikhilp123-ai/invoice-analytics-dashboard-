
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { getTopVendors } from '../../services/api';
import { VendorSpend } from '../../types';

const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse h-full w-full bg-muted rounded-md"></div>
);

const VendorSpendChart: React.FC = () => {
  const [data, setData] = useState<VendorSpend[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const vendorData = await getTopVendors();
      // Create a copy before sorting to avoid mutating the original array
      setData([...vendorData].sort((a, b) => a.spend - b.spend));
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spend by Vendor</CardTitle>
        <CardDescription>Top 10 vendors by total spend.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
            {loading ? <LoadingSkeleton /> : (
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `$${(value as number / 1000)}k`} />
              <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
              <Tooltip
                cursor={{ fill: 'hsl(var(--muted))' }}
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                }}
              />
              <Bar dataKey="spend" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
            )}
        </div>
      </CardContent>
    </Card>
  );
};

export default VendorSpendChart;
