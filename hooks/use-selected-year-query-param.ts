import { useQueryState } from 'nuqs';

export const yearSearchString = 'year';

/** Query param value for "Sve": show every year at once. */
export const ALL_YEARS = 'all';

export function useSelectedYearQueryParam(): [string, (year: string) => void] {
  return useQueryState(yearSearchString, {
    defaultValue: new Date().getFullYear().toString(),
  });
}

/** Whether an item from `year` should be shown for the selected year (always true for "Sve"). */
export function matchesSelectedYear(year: string, selectedYear: string) {
  return selectedYear === ALL_YEARS || year === selectedYear;
}
