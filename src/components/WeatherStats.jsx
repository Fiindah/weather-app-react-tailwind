import React from 'react';

// Sub-komponen untuk item statistik individu
const StatItem = ({ label, value }) => (
  <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-2xl hover:border-gray-700 transition-colors">
    <p className="text-gray-400 text-sm mb-2">{label}</p>
    <p className="text-2xl font-semibold">{value}</p>
  </div>
);

const WeatherStats = ({ data }) => {
  // Jika data belum tersedia, tampilkan placeholder atau null
  if (!data) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-gray-900/50 border border-gray-800 h-24 rounded-2xl" />
        ))}
      </div>
    );
  }

  // Memetakan data dari Open-Meteo current API
  const stats = [
    { 
      label: 'Feels Like', 
      value: `${Math.round(data.apparent_temperature ?? 0)}°` 
    },
    { 
      label: 'Humidity', 
      value: `${data.relative_humidity_2m ?? 0}%` 
    },
    { 
      label: 'Wind', 
      value: `${data.wind_speed_10m ?? 0} km/h` 
    },
    { 
      label: 'Precipitation', 
      value: `${data.precipitation ?? 0} mm` 
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <StatItem key={i} label={stat.label} value={stat.value} />
      ))}
    </div>
  );
};

export default WeatherStats;