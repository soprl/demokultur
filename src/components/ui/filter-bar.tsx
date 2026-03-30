"use client";

type FilterBarProps = {
  search: string;
  city: string;
  category: string;
  popularity: string;
  cities: string[];
  categories: string[];
  onSearch: (value: string) => void;
  onCity: (value: string) => void;
  onCategory: (value: string) => void;
  onPopularity: (value: string) => void;
};

export function FilterBar({
  search,
  city,
  category,
  popularity,
  cities,
  categories,
  onSearch,
  onCity,
  onCategory,
  onPopularity,
}: FilterBarProps) {
  return (
    <div className="grid gap-3 rounded-2xl border border-[#e6e2db] bg-white p-4 md:grid-cols-4">
      <input
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Arama"
        className="input"
      />
      <select value={city} onChange={(e) => onCity(e.target.value)} className="input">
        <option value="">Şehir</option>
        {cities.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <select value={category} onChange={(e) => onCategory(e.target.value)} className="input">
        <option value="">Kategori</option>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <select
        value={popularity}
        onChange={(e) => onPopularity(e.target.value)}
        className="input"
      >
        <option value="">Popülerlik</option>
        <option value="desc">En popülerden</option>
        <option value="asc">Daha sakin</option>
      </select>
    </div>
  );
}
