import React from 'react';
import { SEARCH_PRODUCTS } from '../common';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

const SearchBar = ({ searchTerm, onSearchChange }: SearchBarProps) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder={SEARCH_PRODUCTS}
        value={searchTerm}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
        className="search-input"
      />
      <img 
        src="/search.svg" 
        alt="Search" 
        className="search-icon"
      />
    </div>
  );
};

export default SearchBar;

