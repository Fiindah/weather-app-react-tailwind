import React from 'react';

// Fungsi helper untuk mendapatkan ikon berdasarkan kode cuaca (sama seperti MainCard)
const getWeatherIcon = (code) => {
  if (code === 0) return "☀️";
  if (code >= 1 && code <= 3) return "🌤️";
  if (code >= 45 && code <= 48) return "🌫️";
  if (code >= 51 && code <= 67) return "🌧️";
  if (code >= 71 && code <= 77) return "❄️";
  if (code >= 80 && code <= 82) return "🌦️";
  if (code >= 95) return "⛈️";
  return "☁️";
};

const DailyItem = ({ date, code, maxTemp, minTemp }) => {
  // Mengubah string tanggal menjadi nama hari (Tue, Wed, dst)
  const dayName = new Date(date).toLocaleDateString("en-US", { weekday: "short" });
  const isToday = new Date().toDateString() === new Date(date).toDateString();

  return (
    <div className={`min-w-[110px] p-5 rounded-2xl text-center border transition-all duration-300 ${
      isToday 
      ? "bg-indigo-600/20 border-indigo-500 shadow-lg shadow-indigo-500/10" 
      : "bg-gray-900/50 border-gray-800 hover:border-gray-600"
    }`}>
      <p className={`text-sm mb-3 ${isToday ? "text-indigo-300 font-bold" : "text-gray-400"}`}>
        {isToday ? "Today" : dayName}
      </p>
      <div className="text-3xl mb-3 filter drop-shadow-md">
        {getWeatherIcon(code)}
      </div>
      <div className="flex justify-between text-xs font-semibold px-1">
        <span className="text-white">{Math.round(maxTemp)}°</span>
        <span className="text-gray-500">{Math.round(minTemp)}°</span>
      </div>
    </div>
  );
};

const DailyForecast = ({ dailyData }) => {
  // Guard clause jika data belum ada
  if (!dailyData || !dailyData.time) {
    return (
      <div className="mt-8 animate-pulse">
        <div className="h-6 w-32 bg-gray-800 rounded mb-4"></div>
        <div className="flex gap-4 overflow-hidden">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="min-w-[110px] h-32 bg-gray-900/50 rounded-2xl border border-gray-800"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h4 className="text-lg font-semibold mb-4 text-gray-200 tracking-wide">Daily Forecast (7 Days)</h4>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide select-none">
        {dailyData.time.map((time, index) => (
          <DailyItem 
            key={time}
            date={time}
            code={dailyData.weather_code[index]}
            maxTemp={dailyData.temperature_2m_max[index]}
            minTemp={dailyData.temperature_2m_min[index]}
          />
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;

// import React from 'react';

// const DailyItem = ({ day, icon, high, low }) => (
//   <div className="bg-gray-900/50 border border-gray-800 min-w-[110px] p-5 rounded-2xl text-center hover:border-gray-600 transition cursor-default">
//     <p className="text-sm mb-3 text-gray-400">{day}</p>
//     <div className="text-2xl mb-3">{icon}</div>
//     <div className="flex justify-between text-xs font-medium px-1">
//       <span>{high}°</span>
//       <span className="text-gray-500">{low}°</span>
//     </div>
//   </div>
// );

// const DailyForecast = () => {
//   const days = [
//     { day: 'Tue', icon: '☁️', high: 20, low: 14 },
//     { day: 'Wed', icon: '☀️', high: 24, low: 16 },
//     { day: 'Thu', icon: '🌦️', high: 21, low: 15 },
//     { day: 'Fri', icon: '🌧️', high: 18, low: 12 },
//     { day: 'Sat', icon: '☁️', high: 19, low: 13 },
//     { day: 'Sun', icon: '☀️', high: 26, low: 17 },
//     { day: 'Mon', icon: '☁️', high: 22, low: 15 },
//   ];

//   return (
//     <div className="mt-8">
//       <h4 className="text-lg font-semibold mb-4 text-gray-200">Daily forecast</h4>
//       <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
//         {days.map((item, i) => (
//           <DailyItem 
//             key={i} 
//             day={item.day} 
//             icon={item.icon} 
//             high={item.high} 
//             low={item.low} 
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DailyForecast;