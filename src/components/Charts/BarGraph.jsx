import { BarChart } from "@tremor/react";
import { useEffect, useState } from "react";
import { useAuth } from "../../AuthContext";
import { ordersApi } from "@/api/ordersApi";

const valueFormatter = (number) =>
  `${number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

export default function BarGraph() {
  const [chartdata, setChartData] = useState([]);
  const { user, accessToken } = useAuth();

  useEffect(() => {
    fetchChartData();
  }, []);

  const fetchChartData = async () => {
    try {
      const stats = await ordersApi.restaurantStats(user._id, accessToken);
      setChartData(stats.quarterlyOrders);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <BarChart
      className="mt-2"
      data={chartdata}
      index="name"
      categories={["orders"]}
      colors={["orange-300"]}
      valueFormatter={valueFormatter}
      yAxisWidth={48}
    />
  );
}
