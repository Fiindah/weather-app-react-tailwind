export const fetchCityLocation = async (cityName) => {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`
  );
  const data = await response.json();
  
  if (!data.results || data.results.length === 0) {
    throw new Error("City not found");
  }
  
  return data.results[0]; // Mengembalikan { latitude, longitude, name, country }
};

export const fetchWeather = async (lat, lon) => {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
  );
  
  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }
  
  return await response.json();
};

// const GEO_BASE_URL = "https://geocoding-api.open-meteo.com/v1/search";
// const WEATHER_BASE_URL = "https://api.open-meteo.com/v1/forecast";

// /**
//  * Get latitude & longitude from city name
//  */
// export async function getCityLocation(city) {
//   const response = await fetch(
//     `${GEO_BASE_URL}?name=${encodeURIComponent(city)}&count=1`
//   );

//   if (!response.ok) {
//     throw new Error("Failed to fetch city location");
//   }

//   const data = await response.json();

//   if (!data.results || data.results.length === 0) {
//     throw new Error("City not found");
//   }

//   const { latitude, longitude, name, country } = data.results[0];

//   return {
//     latitude,
//     longitude,
//     name,
//     country,
//   };
// }

// /**
//  * Get current weather & daily forecast
//  */
// export async function getWeather(latitude, longitude) {
//   const response = await fetch(
//     `${WEATHER_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
//   );

//   if (!response.ok) {
//     throw new Error("Failed to fetch weather data");
//   }

//   return response.json();
// }


// // const GEO_BASE_URL = "https://geocoding-api.open-meteo.com/v1/search";
// // const WEATHER_BASE_URL = "https://api.open-meteo.com/v1/forecast";

// // export async function fetchCityLocation(city) {
// //   const res = await fetch(`${GEO_BASE_URL}?name=${city}&count=1`);
// //   const data = await res.json();

// //   if (!data.results || data.results.length === 0) {
// //     throw new Error("City not found");
// //   }

// //   return data.results[0];
// // }

// // export async function fetchWeather(lat, lon) {
// //   const res = await fetch(
// //     `${WEATHER_BASE_URL}?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
// //   );

// //   return res.json();
// // }
