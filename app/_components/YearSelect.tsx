'use client';

import { ALL_YEARS, useSelectedYearQueryParam } from '@/hooks/use-selected-year-query-param';
import { cn } from '@/utils/cn';

interface YearSelectProps {
  className?: string;
}

export function YearSelect({ className = '' }: YearSelectProps) {
  const [selectedYear, setSelectedYear] = useSelectedYearQueryParam();

  return (
    <select
      value={selectedYear}
      onChange={(e) => setSelectedYear(e.target.value)}
      className={cn(
        'px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-700 outline-none text-sm sm:text-base',
        className,
      )}
    >
      <option value={ALL_YEARS}>Sve</option>
      <option value="2026">2026</option>
      <option value="2025">2025</option>
      <option value="2024">2024</option>
      <option value="2023">2023</option>
    </select>
  );
}
