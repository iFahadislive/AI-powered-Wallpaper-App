import React from 'react';

interface CategoryTabsProps {
    selectedCategory: string | null;
    onSelectCategory: (category: string | null) => void;
}

const categories = [
    'Nature',
    'Technology',
    'Travel',
    'Cityscapes',
    'Space',
    'Animals',
    'Textures',
    'Minimalist',
];

const CategoryTabs: React.FC<CategoryTabsProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="flex items-center space-x-2 overflow-x-auto pb-3 -mx-4 px-4">
       <button
            onClick={() => onSelectCategory(null)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 whitespace-nowrap ${
                selectedCategory === null
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
        >
            Home
        </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 whitespace-nowrap ${
            selectedCategory === category
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
