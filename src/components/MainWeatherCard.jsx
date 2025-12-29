import React from 'react';

const MainWeatherCard = ({ city, temp, weatherCode }) => {
  if (temp === undefined) return null;

  const getWeatherVisual = (code) => {
  // WMO Weather interpretation codes (WW)
  // https://open-meteo.com/en/docs
  if (code === 0) return { icon: "☀️", label: "Clear Sky", color: "bg-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.6)]" };
  if (code >= 1 && code <= 3) return { icon: "🌤️", label: "Partly Cloudy", color: "bg-gray-300 shadow-[0_0_30px_rgba(209,213,219,0.5)]" };
  if (code >= 45 && code <= 48) return { icon: "🌫️", label: "Foggy", color: "bg-slate-400 shadow-[0_0_30px_rgba(148,163,184,0.5)]" };
  if (code >= 51 && code <= 67) return { icon: "🌧️", label: "Rainy", color: "bg-blue-400 shadow-[0_0_30px_rgba(96,165,250,0.5)]" };
  if (code >= 71 && code <= 77) return { icon: "❄️", label: "Snowy", color: "bg-white shadow-[0_0_30px_rgba(255,255,255,0.5)]" };
  if (code >= 80 && code <= 82) return { icon: "🌦️", label: "Showers", color: "bg-indigo-400 shadow-[0_0_30px_rgba(129,140,248,0.5)]" };
  if (code >= 95) return { icon: "⛈️", label: "Thunderstorm", color: "bg-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.5)]" };
  
  return { icon: "☁️", label: "Cloudy", color: "bg-gray-400" };
};

  const visual = getWeatherVisual(weatherCode);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="relative bg-gradient-to-br from-blue-600 to-indigo-900 rounded-3xl p-8 h-64 flex items-center justify-between overflow-hidden shadow-2xl">
      {/* Dekorasi Partikel (Opsional) */}
      <div className="absolute top-10 left-1/2 text-yellow-400 text-[10px] animate-pulse">✦</div>
    <div className="absolute bottom-10 left-1/3 text-orange-400 text-[10px]">✦</div>
      <div className="absolute top-5 left-1/4 opacity-20 text-white text-xl">✦</div>
      <div className="absolute bottom-10 right-1/3 opacity-20 text-white text-lg">✦</div>

      <div className="z-10">
        <h3 className="text-2xl font-bold tracking-tight">{city || "Loading..."}</h3>
        <p className="text-blue-200 text-sm md:text-base font-medium">{today}</p>
        <div className="mt-2 inline-block bg-white/10 px-3 py-1 rounded-full text-xs backdrop-blur-md">
          {visual.label}
        </div>
      </div>

      <div className="flex items-center gap-6 z-10">
        {/* Ikon Dinamis */}
        <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-4xl md:text-5xl transition-all duration-700 ${visual.color}`}>
          {visual.icon}
        </div>
        
        <div className="text-7xl md:text-8xl font-bold flex leading-none tracking-tighter">
          {Math.round(temp)}<span className="text-4xl md:text-5xl mt-2">°</span>
        </div>
      </div>
    </div>
  );
};

export default MainWeatherCard;

// import React from 'react';

// const MainWeatherCard = ({ city, temp }) => {
//   if (temp === undefined) return null;

//   const today = new Date().toLocaleDateString("en-US", {
//     weekday: "long",
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });

//   return (
//     <div className="relative bg-gradient-to-br from-blue-600 to-indigo-900 rounded-3xl p-8 h-64 flex items-center justify-between overflow-hidden">
//       <div className="z-10">
//         <h3 className="text-2xl font-bold">{city || "Loading..."}</h3>
//         <p className="text-blue-200">{today}</p>
//       </div>
//       <div className="flex items-center gap-4 z-10">
//         <div className="w-16 h-16 bg-yellow-400 rounded-full shadow-[0_0_30px_rgba(250,204,21,0.6)]"></div>
//         <div className="text-7xl font-bold flex leading-none">
//           {temp}<span>°</span>
//         </div>
//       </div>
//     </div>
//   );
// };
// export default MainWeatherCard;