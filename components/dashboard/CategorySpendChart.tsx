
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { getCategorySpend } from '../../services/api';
import { CategorySpend } from '../../types';

const COLORS = ['hsl(222.2, 47.4%, 11.2%)', 'hsl(222.2, 47.4%, 25.2%)', 'hsl(222.2, 47.4%, 40.2%)', 'hsl(222.2, 47.4%, 55.2%)', 'hsl(222.2, 47.4%, 70.2%)'];

const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse h-full w-full bg-muted rounded-full"></div>
);


const CategorySpendChart: React.FC = () => {
    const [data, setData] = useState<CategorySpend[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const categoryData = await getCategorySpend();
            setData(categoryData);
            setLoading(false);
        };
        fetchData();
    }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spend by Category</CardTitle>
        <CardDescription>Distribution of spend across categories.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full">
            {loading ? <div className="h-full w-full flex items-center justify-center"><LoadingSkeleton /></div> : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
            )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CategorySpendChart;
