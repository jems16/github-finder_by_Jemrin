import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSearch: () => void;
  onToggleDark: () => void;
  dark: boolean;
}

const SearchBar: React.FC<Props> = ({ value, onChange, onSearch, onToggleDark, dark }) => {
  return (
    <div className="flex gap-2 w-full max-w-lg items-center">
      {/* Input pencarian */}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch()}
        placeholder="Search GitHub users..."
        className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-gray-100 dark:border-slate-700"
        aria-label="search"
      />

      {/* Tombol Search */}
      <button
        onClick={onSearch}
        className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
      >
        Search
      </button>

      {/* Tombol Toggle Dark Mode
      <button
        onClick={onToggleDark}
        className="p-2 rounded-xl border border-gray-300 dark:border-slate-700 hover:bg-gray-200 dark:hover:bg-slate-800 transition"
        aria-label="Toggle dark mode"
      >
        {dark ? <Sun size={20} /> : <Moon size={20} />}
      </button> */}
    </div>
  );
};

export default SearchBar;
