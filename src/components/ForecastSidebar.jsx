import React from 'react';

const HourlyItem = ({ time, temp, code }) => {
  // Format waktu dari "2023-01-01T14:00" menjadi "2 PM"
  const hour = new Date(time).toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true,
  });

  const getIcon = (code) => {
    if (code === 0) return "☀️";
    if (code >= 1 && code <= 3) return "🌤️";
    if (code >= 51 && code <= 67) return "🌧️";
    return "☁️";
  };

  return (
    <div className="flex justify-between items-center bg-gray-800/30 p-4 rounded-xl border border-white/5 hover:bg-gray-800/50 transition-all group">
      <div className="flex items-center gap-3">
        <span className="text-2xl group-hover:scale-110 transition-transform">
          {getIcon(code)}
        </span>
        <span className="text-sm font-medium text-gray-300">{hour}</span>
      </div>
      <span className="font-bold text-white">{Math.round(temp)}°</span>
    </div>
  );
};

const ForecastSidebar = ({ hourlyData }) => {
  if (!hourlyData || !hourlyData.time) {
    return (
      <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-6 h-full animate-pulse">
        <div className="h-6 w-32 bg-gray-800 rounded mb-6"></div>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-14 bg-gray-800/30 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  // LOGIC: Ambil indeks waktu saat ini untuk menampilkan ramalan ke depan
  const currentHour = new Date().getHours();
  
  // Kita ambil 6 data poin mulai dari jam sekarang
  // Data Open-Meteo dimulai dari jam 00:00, jadi index sama dengan jam
  const displayHours = hourlyData.time
    .map((t, i) => i)
    .filter(i => i >= currentHour)
    .slice(0, 6);

  return (
    <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-6 h-full backdrop-blur-sm">
      <div className="flex justify-between items-center mb-6">
        <h4 className="font-semibold text-gray-200">Hourly Forecast</h4>
        <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded uppercase tracking-wider font-bold">
          Next 6 Hours
        </span>
      </div>
      
      <div className="space-y-3">
        {displayHours.map((index) => (
          <HourlyItem 
            key={hourlyData.time[index]}
            time={hourlyData.time[index]}
            temp={hourlyData.temperature_2m[index]}
            code={hourlyData.weather_code[index]}
          />
        ))}
      </div>

      <div className="mt-8 p-4 bg-indigo-600/10 rounded-2xl border border-indigo-500/20">
        <p className="text-xs text-indigo-200 leading-relaxed text-center italic">
          "Don't forget to bring an umbrella if it looks cloudy!"
        </p>
      </div>
    </div>
  );
};

export default ForecastSidebar;

// import React from 'react';

// const HourlyItem = ({ hour, temp, icon }) => (
//   <div className="flex justify-between items-center bg-gray-800/30 p-3 rounded-xl border border-white/5 hover:bg-gray-800/50 transition">
//     <div className="flex items-center gap-3">
//       <span className="text-xl">{icon}</span>
//       <span className="text-sm">{hour} PM</span>
//     </div>
//     <span className="font-semibold text-sm">{temp}°</span>
//   </div>
// );

// const ForecastSidebar = () => {
//   const hours = [3, 4, 5, 6, 7, 8];
  
//   return (
//     <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-6 h-full">
//       <div className="flex justify-between items-center mb-6">
//         <h4 className="font-semibold">Hourly forecast</h4>
//         <select className="bg-gray-800 text-xs p-1 rounded border border-gray-700 outline-none">
//           <option>Tuesday</option>
//         </select>
//       </div>
//       <div className="space-y-4">
//         {hours.map((h) => (
//           <HourlyItem key={h} hour={h} temp={20} icon="☁️" />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ForecastSidebar;
