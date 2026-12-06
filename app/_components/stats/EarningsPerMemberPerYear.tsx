import { Card } from '@/ui/atoms/Card';
import { Report } from '@/types/types';
import { getMembers } from '@/utils/get-members';

interface EarningsPerMemberPerYearProps {
  reports: Array<Report>;
}

const members = getMembers('deal');

function formatAmount(amount: number) {
  return Math.round(amount).toLocaleString('hr-HR');
}

export function EarningsPerMemberPerYear({ reports }: EarningsPerMemberPerYearProps) {
  // year -> [marko, tali, dario]
  const earningsByYear = reports.reduce<Record<string, number[]>>((acc, report) => {
    const yearTotals = (acc[report.year] ??= members.map(() => 0));
    members.forEach((_, index) => {
      yearTotals[index] += Number(report.netRoyaltiesPerPerson[index] ?? 0);
    });
    return acc;
  }, {});

  const years = Object.keys(earningsByYear).sort();
  const memberTotals = members.map((_, index) =>
    years.reduce((acc, year) => acc + earningsByYear[year][index], 0),
  );
  const sum = (values: number[]) => values.reduce((acc, value) => acc + value, 0);

  return (
    <Card>
      <p className="mb-3 text-center">Zarada po članovima i godinama</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm tabular-nums">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700 text-xs uppercase">
              <th className="py-2 pr-2 text-left font-semibold">Godina</th>
              {members.map((member) => (
                <th key={member.index} className="py-2 px-2 text-right font-semibold">
                  {member.name}
                </th>
              ))}
              <th className="py-2 pl-2 text-right font-semibold">Ukupno</th>
            </tr>
          </thead>
          <tbody>
            {years.map((year) => (
              <tr key={year} className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-2 pr-2 font-medium">{year}</td>
                {earningsByYear[year].map((amount, index) => (
                  <td
                    key={members[index].index}
                    className="py-2 px-2 text-right text-gray-600 dark:text-gray-300"
                  >
                    {formatAmount(amount)}
                  </td>
                ))}
                <td className="py-2 pl-2 text-right font-medium">
                  {formatAmount(sum(earningsByYear[year]))}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="font-semibold">
              <td className="pt-2 pr-2">Ukupno</td>
              {memberTotals.map((amount, index) => (
                <td key={members[index].index} className="pt-2 px-2 text-right">
                  {formatAmount(amount)}
                </td>
              ))}
              <td className="pt-2 pl-2 text-right">{formatAmount(sum(memberTotals))}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </Card>
  );
}
