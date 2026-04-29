import { useState } from 'react';

export function useFilters(data) {
  const [successFilter, setSuccessFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');

  const years = data
    ? [...new Set(data.map((l) => new Date(l.date_utc).getFullYear()))]
    : [];

  const filtered = data
    ? data.filter((launch) => {
        const matchSuccess =
          successFilter === 'all' ||
          (successFilter === 'success' && launch.success === true) ||
          (successFilter === 'failure' && launch.success === false);

        const matchYear =
          yearFilter === 'all' ||
          new Date(launch.date_utc).getFullYear() === Number(yearFilter);

        return matchSuccess && matchYear;
      })
    : [];

  return {
    filtered,
    successFilter,
    setSuccessFilter,
    yearFilter,
    setYearFilter,
    years,
  };
}