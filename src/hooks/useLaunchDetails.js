import { useQuery } from '@tanstack/react-query';
import { fetchLaunchById } from '../services/spacex';

export function useLaunchDetails(id) {
  return useQuery({
    queryKey: ['launch', id],
    queryFn: () => fetchLaunchById(id),
  });
}