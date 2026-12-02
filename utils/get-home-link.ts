import { TABS, tabSearchString } from '@/hooks/use-selected-tab-query-param';
import { yearSearchString } from '@/hooks/use-selected-year-query-param';

/**
 * Builds the link back to the home page, restoring the tab and year the user came from.
 * Expects the current page's search params to carry `from` and `year`.
 */
export function getHomeLink(searchParams: Pick<URLSearchParams, 'get'>) {
  const params = new URLSearchParams();

  if (searchParams.get('from') === 'gigs') {
    params.set(tabSearchString, TABS.GIGS);
  }

  const year = searchParams.get(yearSearchString);
  if (year) {
    params.set(yearSearchString, year);
  }

  const query = params.toString();
  return query ? `/?${query}` : '/';
}
