import { useState } from "react";
import { fetchCityLocation, fetchWeather } from "../services/weatherService";

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchWeather = async (cityName) => {
    if (!cityName) return;

    try {
      setLoading(true);
      setError(null);

      // 1. Ambil Lokasi
      const location = await fetchCityLocation(cityName);
      
      // Validasi jika lokasi tidak ditemukan (tergantung return dari service-mu)
      if (!location) {
        throw new Error("City not found. Please try another name.");
      }

      // 2. Ambil Data Cuaca
      const weatherData = await fetchWeather(
        location.latitude,
        location.longitude
      );

      setCity(`${location.name}, ${location.country}`);
      setWeather(weatherData);
    } catch (err) {
      // Perbaikan di sini: Menangani err jika bukan objek Error standar
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(errorMessage);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return {
    weather,
    city,
    loading,
    error,
    searchWeather,
  };
}

// import { useState } from "react";
// import { fetchCityLocation, fetchWeather } from "../services/weatherService";

// export function useWeather() {
//   const [weather, setWeather] = useState(null);
//   const [city, setCity] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const searchWeather = async (cityName) => {
//     try {
//       setLoading(true);
//       setError(null);

//       const location = await fetchCityLocation(cityName);
//       const weatherData = await fetchWeather(
//         location.latitude,
//         location.longitude
//       );

//       setCity(`${location.name}, ${location.country}`);
//       setWeather(weatherData);
//     } catch (err) {
//       setError(err.message);
//       setWeather(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return {
//     weather,
//     city,
//     loading,
//     error,
//     searchWeather,
//   };
// }
