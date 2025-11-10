import React from 'react';

export default function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  // Ensure categories is an array
  const safeCategories = Array.isArray(categories) ? categories : [];
  
  return (
    <div className="container mb-4">
      <div className="row">
        <div className="col-12">
          <h5 className="text-dark mb-3">Filter by Category:</h5>
          <div className="d-flex flex-wrap gap-2" role="group">
            <button
              type="button"
              className={`btn ${selectedCategory === 'All' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => onCategoryChange('All')}
            >
              All Categories
            </button>
            {safeCategories.map((category) => (
              <button
                key={category._id || category.id || category.CategoryName}
                type="button"
                className={`btn ${selectedCategory === category.CategoryName ? 'btn-success' : 'btn-outline-success'}`}
                onClick={() => onCategoryChange(category.CategoryName)}
              >
                {category.CategoryName}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
