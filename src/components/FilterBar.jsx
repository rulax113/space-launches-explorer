const selectStyle = {
  padding: '8px 12px',
  border: '1px solid #d1d5db',
  borderRadius: '8px',
  fontSize: '14px',
  color: '#374151',
  background: '#fff',
  cursor: 'pointer',
  outline: 'none',
};

export default function FilterBar({
  successFilter, setSuccessFilter,
  yearFilter, setYearFilter,
  years,
}) {
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
      <select
        value={successFilter}
        onChange={(e) => setSuccessFilter(e.target.value)}
        style={selectStyle}
      >
        <option value="all">Wszystkie statusy</option>
        <option value="success">Sukces</option>
        <option value="failure">Porażka</option>
      </select>

      <select
        value={yearFilter}
        onChange={(e) => setYearFilter(e.target.value)}
        style={selectStyle}
      >
        <option value="all">Wszystkie lata</option>
        {years.map((year) => (
          <option key={year} value={year}>{year}</option>
        ))}
      </select>
    </div>
  );
}