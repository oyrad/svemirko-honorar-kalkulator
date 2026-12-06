import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '@/ui/atoms/Card';
import { Report } from '@/types/types';

interface RoyaltiesPerYearProps {
  reports: Array<Report>;
}

export function RoyaltiesPerYear({ reports }: RoyaltiesPerYearProps) {
  const royaltiesByYear = reports.reduce<Record<string, number>>((acc, report) => {
    acc[report.year] = (acc[report.year] ?? 0) + Number(report.netRoyalties);
    return acc;
  }, {});

  const chartData = Object.keys(royaltiesByYear)
    .sort()
    .map((year) => ({ name: year, pay: Math.round(royaltiesByYear[year]) }));

  return (
    <Card className="dark:bg-white">
      <p className="mb-2 text-center dark:text-black">Zarada po godinama</p>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart
          width={500}
          height={350}
          data={chartData}
          className="bg-white"
          margin={{
            left: -14,
          }}
        >
          <CartesianGrid strokeDasharray="2 2" />
          <XAxis dataKey="name" fontSize={12} interval={0} />
          <YAxis fontSize={12} />
          <Tooltip labelClassName="dark:text-black" />
          <Bar dataKey="pay" fill="#0a77aa" name="Zarada" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
