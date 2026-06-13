import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipeCategories, selectRecipeCategories } from '@/redux/slices/recipesSlice';

const RecipeCategories = ({ handleCategorySearch }) => {
  const dispatch = useDispatch();
  const categories = useSelector(selectRecipeCategories);

  useEffect(() => {
    dispatch(fetchRecipeCategories());
  }, [dispatch]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
      {categories.map((category, index) => (
        <div
          onClick={() => handleCategorySearch(category.strCategory, 'c')}
          key={category.strCategory}
          className={`relative group overflow-hidden bg-gray-200 rounded-lg hover:cursor-pointer ${index === 0 ? 'md:row-span-2' : ''} ${index === 1 ? 'lg:col-span-2' : ''}`}
        >
          {category.image && (
            <img
              src={category.image}
              alt={category.strCategory}
              className={`w-full ${index === 0 ? 'h-80' : 'h-40'} object-cover rounded-t-lg filter blur-[1px] opacity-80`}
            />
          )}
          <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-80 transition-opacity duration-300">
            <p className="text-white text-lg font-bold">{category.strCategory}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecipeCategories;
