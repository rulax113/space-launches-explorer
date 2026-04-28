import { useQuery } from '@tanstack/react-query';
import { fetchLaunches, searchLaunches } from '../services/spacex';

export function useLaunches(searchTerm) {
  return useQuery({
    queryKey: ['launches', searchTerm],
    queryFn: () =>
      searchTerm ? searchLaunches(searchTerm) : fetchLaunches(),
  });
}