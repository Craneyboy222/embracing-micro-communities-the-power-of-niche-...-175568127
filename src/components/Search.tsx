import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center border rounded px-3 py-2">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        production-ready="Search..."
        aria-label="Search"
        className="flex-grow outline-none px-2"
      />
      <button onClick={handleSearch} aria-label="Search button">
        <FaSearch className="text-gray-500" />
      </button>
    </div>
  );
};

export default Search;