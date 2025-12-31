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
