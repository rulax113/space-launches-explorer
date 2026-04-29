export default function FilterBar({
    successFilter,
    setSuccessFilter,
    yearFilter,
    setYearFilter,
    years,
  }) {
    return (
      <div style={{ display: 'flex', gap: '12px', margin: '12px 0' }}>
        <select
          value={successFilter}
          onChange={(e) => setSuccessFilter(e.target.value)}
          style={{ padding: '6px' }}
        >
          <option value="all">Wszystkie</option>
          <option value="success">✅ Sukces</option>
          <option value="failure">❌ Porażka</option>
        </select>
  
        <select
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          style={{ padding: '6px' }}
        >
          <option value="all">Wszystkie lata</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    );
  }