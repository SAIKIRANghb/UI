import { LineChart } from "@tremor/react";
import { useEffect, useState } from "react";
import { useAuth } from "../../AuthContext";
import { reviewsApi } from "@/api/reviewsApi";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const customTooltip = ({ payload, active }) => {
  if (!active || !payload) return null;
  return (
    <div className="w-56 rounded-tremor-default text-tremor-default bg-tremor-background p-2 shadow-tremor-dropdown border border-tremor-border">
      {payload.map((category, idx) => (
        <div key={idx} className="flex flex-1 space-x-2.5">
          <div className={`w-1 flex flex-col bg-${category.color}-500 rounded`} />
          <div className="space-y-1">
            <p className="text-tremor-content">{category.dataKey}</p>
            <p className="font-medium text-tremor-content-emphasis">
              {category.value} Rating
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export const AreaGraph = () => {
  const [ratingData, setRatingData] = useState([]);
  const { user, accessToken } = useAuth();

  useEffect(() => {
    const fetchReviews = async () => {
      if (!user?._id) return;
      try {
        const reviews = await reviewsApi.byRestaurant(user._id, accessToken);
        setRatingData(buildMonthlyRatings(reviews || []));
      } catch (error) {
        console.error("Error fetching ratings:", error);
      }
    };

    fetchReviews();
  }, [user, accessToken]);

  return (
    <LineChart
      className="mt-2"
      data={ratingData}
      index="date"
      categories={["Rating"]}
      colors={["orange-400"]}
      yAxisWidth={30}
      customTooltip={customTooltip}
      tickGap={2}
    />
  );
};

const buildMonthlyRatings = (reviews) => {
  const buckets = months.map((month) => ({ date: month, total: 0, count: 0 }));
  reviews.forEach((review) => {
    const date = new Date(review.createdAt || review.updatedAt || Date.now());
    const bucket = buckets[date.getMonth()];
    bucket.total += Number(review.rating || 0);
    bucket.count += 1;
  });
  return buckets.map((bucket) => ({
    date: bucket.date,
    Rating: bucket.count === 0 ? 0 : Number((bucket.total / bucket.count).toFixed(1)),
  }));
};
