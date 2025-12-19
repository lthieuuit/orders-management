import React from 'react';
import { ALL_CATEGORIES, CATEGORY_FILTER } from '../common';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter = ({ 
  categories, 
  selectedCategory, 
  onCategoryChange 
}: CategoryFilterProps) => {
  return (
    <div className="category-filter">
      <label htmlFor="category-select">{CATEGORY_FILTER}</label>
      <select
        id="category-select"
        value={selectedCategory}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onCategoryChange(e.target.value)}
        className="category-select"
      >
        <option value="">{ALL_CATEGORIES}</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;

