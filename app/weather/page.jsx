import WeatherDashboard from "./WeatherDashboard";

export const metadata = {
  title: "Lienden Weather",
  description:
    "Live weather conditions, dynamic sky visualization, and astronomical information for Lienden, Netherlands.",
  alternates: {
    canonical: "/weather",
  },
};

export default function WeatherPage() {
  return <WeatherDashboard />;
}
