import { Search, X } from 'lucide-react';

const SearchBar = ({ value, onChange, placeholder = 'Search hotels by name or location...' }) => {
  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-10 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm
                     focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent
                     transition-all duration-200 text-gray-700 placeholder-gray-400"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;