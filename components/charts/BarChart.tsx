'use client';

import dynamic from 'next/dynamic';

const RechartsBarChart = dynamic(
  () => import('recharts').then((mod) => mod.BarChart),
  { ssr: false }
);

const RechartsBar = dynamic(
  () => import('recharts').then((mod) => mod.Bar),
  { ssr: false }
);

const RechartsXAxis = dynamic(
  () => import('recharts').then((mod) => mod.XAxis),
  { ssr: false }
);

const RechartsYAxis = dynamic(
  () => import('recharts').then((mod) => mod.YAxis),
  { ssr: false }
);

const RechartsCartesianGrid = dynamic(
  () => import('recharts').then((mod) => mod.CartesianGrid),
  { ssr: false }
);

const RechartsTooltip = dynamic(
  () => import('recharts').then((mod) => mod.Tooltip),
  { ssr: false }
);

const RechartsLegend = dynamic<any>(
  () => import('recharts').then((mod) => mod.Legend as any),
  { ssr: false }
);

const RechartsResponsiveContainer = dynamic(
  () => import('recharts').then((mod) => mod.ResponsiveContainer),
  { ssr: false }
);

interface BarChartProps {
  data: any[];
  dataKey: string;
  xAxisKey: string;
  fill?: string;
  height?: number | string;
  width?: number | string;
}

export function BarChart({
  data,
  dataKey,
  xAxisKey,
  fill = '#3b82f6',
  height = 350,
  width = '100%',
}: BarChartProps) {
  return (
    <div style={{ width, height }}>
      <RechartsResponsiveContainer width="100%" height="100%">
        <RechartsBarChart data={data}>
          <RechartsCartesianGrid strokeDasharray="3 3" />
          <RechartsXAxis dataKey={xAxisKey} />
          <RechartsYAxis />
          <RechartsTooltip />
          <RechartsLegend />
          <RechartsBar dataKey={dataKey} name="Topics Completed" fill={fill} />
        </RechartsBarChart>
      </RechartsResponsiveContainer>
    </div>
  );
}
