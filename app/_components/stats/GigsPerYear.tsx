import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '@/ui/atoms/Card';
import { Gig } from '@/types/types';

interface GigsPerYearProps {
  gigs: Array<Gig>;
}

export function GigsPerYear({ gigs }: GigsPerYearProps) {
  const gigsByYear = gigs.reduce<Record<string, number>>((acc, gig) => {
    const year = gig.date.split('-')[0];
    acc[year] = (acc[year] ?? 0) + 1;
    return acc;
  }, {});

  const chartData = Object.keys(gigsByYear)
    .sort()
    .map((year) => ({ name: year, gigs: gigsByYear[year] }));

  return (
    <Card className="dark:bg-white">
      <p className="mb-2 text-center dark:text-black">Broj svirki po godinama</p>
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
          <YAxis fontSize={12} allowDecimals={false} />
          <Tooltip labelClassName="dark:text-black" />
          <Bar dataKey="gigs" fill="#349e77" name="Svirke" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
