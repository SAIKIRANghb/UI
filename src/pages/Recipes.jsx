import React, { useEffect, useRef, useState } from 'react';
import RecipeBar from '@/components/Recipes/RecipeBar';
import CountryCards from '@/components/Recipes/CountryCards';
import Sidebar from '@/components/Recipes/Sidebar';
import RecipeGrid from '@/components/Recipes/RecipeGrid';
import RecipeCard from '@/components/Recipes/RecipeCard';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchRecipeAreas,
  fetchRecipes,
  selectRecipeAreas,
  selectRecipeSearchResults,
  selectRecipes,
} from '@/redux/slices/recipesSlice';

const Recipes = () => {
  const [searchText, setSearchText] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const targetDivRef = useRef(null);
  const dispatch = useDispatch();
  const allRecipes = useSelector(selectRecipes);
  const searchResults = useSelector(selectRecipeSearchResults);
  const areas = useSelector(selectRecipeAreas);

  useEffect(() => {
    setShowSearchResults(false);
    dispatch(fetchRecipes({ limit: 16 }));
    dispatch(fetchRecipeAreas());
  }, [dispatch]);

  const scrollToResults = () => {
    window.scrollTo({
      top: 350,
      behavior: 'smooth',
    });
  };

  const handleSearch = async () => {
    await dispatch(fetchRecipes({ query: searchText, limit: 50 }));
    scrollToResults();
    setShowSearchResults(true);
  };

  const handleCategorySearch = async (value, type) => {
    const param = type === 'a' ? { area: value } : { category: value };
    await dispatch(fetchRecipes({ ...param, limit: 50 }));
    scrollToResults();
    setSearchText(value);
    setShowSearchResults(true);
  };

  return (
    <div className="w-screen min-h-screen">
      <RecipeBar
        searchText={searchText}
        setSearchText={setSearchText}
        handleSearch={handleSearch}
        handleCategorySearch={handleCategorySearch}
      />

      <div className="mt-20">
        <CountryCards countries={areas} handleCategorySearch={handleCategorySearch} />
      </div>
      <div className="flex mt-40">
        <div>
          <Sidebar />
        </div>
        {!showSearchResults && (
          <div>
            <RecipeGrid recipes={allRecipes.slice(0, 8)} />
            {allRecipes[9] && <RecipeCard recipe={allRecipes[9]} />}
            <RecipeGrid recipes={allRecipes.slice(10, 14)} />
          </div>
        )}
        {showSearchResults && (
          <div ref={targetDivRef}>
            <h1 className="text-lg font-semibold ml-10">
              Your Search Results for "{searchText}"
            </h1>
            <RecipeGrid recipes={searchResults.slice(0, 4)} />
            {searchResults[5] && <RecipeCard recipe={searchResults[5]} />}
            <RecipeGrid recipes={searchResults.slice(6, searchResults.length)} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Recipes;
