import { useState } from 'react';

export function useFilters(data) {
  const [successFilter, setSuccessFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [activeTag, setActiveTag] = useState('');

  const years = data
    ? [...new Set(data.map((l) => new Date(l.date_utc).getFullYear()))]
    : [];

  function filtered(getTagsForLaunch) {
    if (!data) return [];
    return data.filter((launch) => {
      const matchSuccess =
        successFilter === 'all' ||
        (successFilter === 'success' && launch.success === true) ||
        (successFilter === 'failure' && launch.success === false);

      const matchYear =
        yearFilter === 'all' ||
        new Date(launch.date_utc).getFullYear() === Number(yearFilter);

      const matchTag =
        !activeTag ||
        getTagsForLaunch(launch.id).includes(activeTag);

      return matchSuccess && matchYear && matchTag;
    });
  }

  return {
    filtered,
    successFilter, setSuccessFilter,
    yearFilter, setYearFilter,
    activeTag, setActiveTag,
    years,
  };
}