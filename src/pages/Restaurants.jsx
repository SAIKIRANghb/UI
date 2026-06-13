import RestaurantTopBar from "@/components/Restaurant/RestaurantTopBar";
import RestaurantGrid from "@/components/Restaurant/RestaurantGrid";
import { useEffect, useState } from "react";
import NoDelivery from "@/components/Restaurant/NoDelivery";
import { restaurantsApi } from "@/api/restaurantsApi";

const Restaurants = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState("");
  const [visibleRestaurants, setVisibleRestaurants] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [city, area] = location.split("-").map((part) => part.trim());
        const params = new URLSearchParams();
        if (city) params.set("city", city);
        if (area) params.set("area", area);
        setData(await restaurantsApi.list(Object.fromEntries(params)));
        setVisibleRestaurants(0);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [location]);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const locations = await restaurantsApi.locations();
        const city = Object.keys(locations)[0];
        const area = city && locations[city] && locations[city][0];
        if (city && area) {
          setLocation(`${city} - ${area}`);
        }
      } catch (error) {
        console.error("Error fetching locations:", error);
      }
    };

    fetchLocations();
  }, []);

  useEffect(() => {
    if (data != null) {
      setSearchResults(filterRestaurants(searchText, data));
    }
  }, [searchText, data]);

  const filterRestaurants = (searchText, restaurants) => {
    const normalizedSearchText = searchText.toLowerCase();

    return restaurants.filter((restaurant) => {
      if (restaurant.name.toLowerCase().includes(normalizedSearchText)) {
        return true;
      }

      if (restaurant.cuisine.toLowerCase().includes(normalizedSearchText)) {
        return true;
      }

      return false;
    });
  };

  return (
    <div className="mt-32">
      <RestaurantTopBar
        location={location}
        setLocation={setLocation}
        searchText={searchText}
        setSearchText={setSearchText}
      />
      {data != null && searchText == "" && (
        <div className="mt-6">
          <RestaurantGrid
            restaurants={data}
            visibleRestaurants={visibleRestaurants}
            setVisibleRestaurants={setVisibleRestaurants}
          />
        </div>
      )}
      {data != null && searchText != "" && searchResults.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg text-gray-600 mb-2 ml-10 font-semibold">
            Your Search Results for '{searchText}'
          </h3>
          <RestaurantGrid
            restaurants={searchResults}
            visibleRestaurants={visibleRestaurants}
            setVisibleRestaurants={setVisibleRestaurants}
          />
        </div>
      )}
      {data == null && (
        <div className="h-fit">
          <NoDelivery />
        </div>
      )}
    </div>
  );
};

export default Restaurants;
