import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import MainWeatherCard from '../components/MainWeatherCard';
import WeatherStats from '../components/WeatherStats';
import DailyForecast from '../components/DailyForecast';
import ForecastSidebar from '../components/ForecastSidebar';
import React, { useEffect } from 'react';
import { useWeather } from '../hooks/useWeather';

const Home = () => {
  const { weather, city, loading, error, searchWeather } = useWeather();

  // Jalankan pencarian pertama kali saat aplikasi dibuka
  useEffect(() => {
    searchWeather("Tokyo");
  }, []);

  // Jika error muncul
  if (error) return <div className="text-white">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-[#08082e] text-white p-6">
      <Header />
      <SearchBar onSearch={searchWeather} />

      {/* JIKA LOADING ATAU WEATHER MASIH NULL */}
      {loading || !weather ? (
        <div className="text-center mt-20 text-xl">Loading weather data...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="lg:col-span-2 space-y-8">
            <MainWeatherCard 
              city={city} 
              temp={weather.current.temperature_2m} 
              weatherCode={weather.current.weather_code} 
            />
            
            <WeatherStats data={weather?.current} />
            <DailyForecast dailyData={weather?.daily} />
          </div>

          <aside className="lg:col-span-1">
            <ForecastSidebar hourlyData={weather?.hourly} />
          </aside>
        </div>
      )}
    </div>
  );
};

export default Home;