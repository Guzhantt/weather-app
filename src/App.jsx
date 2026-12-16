import React, { useState, useEffect } from 'react';
import { fetchWeatherData } from './services/weatherApi';
import { BackgroundEffects } from './components/BackgroundEffects';
import { DeviceFrame } from './components/DeviceFrame';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import { WeatherDetails } from './components/WeatherDetails';
import { CitySearch } from './components/CitySearch';
import { WeatherIcon } from './components/WeatherIcons';

const DEFAULT_CITIES = [
  { id: 'beijing', name: '北京', latitude: 39.9042, longitude: 116.4074, timezone: 'Asia/Shanghai', country: '中国', admin1: '北京市' },
  { id: 'shanghai', name: '上海', latitude: 31.2304, longitude: 121.4737, timezone: 'Asia/Shanghai', country: '中国', admin1: '上海市' },
  { id: 'tokyo', name: '东京', latitude: 35.6762, longitude: 139.6503, timezone: 'Asia/Tokyo', country: '日本', admin1: '东京都' },
  { id: 'london', name: '伦敦', latitude: 51.5074, longitude: -0.1278, timezone: 'Europe/London', country: '英国', admin1: '英格兰' },
  { id: 'newyork', name: '纽约', latitude: 40.7128, longitude: -74.0060, timezone: 'America/New_York', country: '美国', admin1: '纽约州' }
];

function App() {
  const [activeCity, setActiveCity] = useState(DEFAULT_CITIES[0]);
  const [weatherData, setWeatherData] = useState(null);
  const [savedCities, setSavedCities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize saved cities from local storage or defaults
  useEffect(() => {
    const stored = localStorage.getItem('saved_cities');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.length > 0) {
          setSavedCities(parsed);
          // Set first saved city as active
          setActiveCity(parsed[0]);
          return;
        }
      } catch (e) {
        console.error('Error parsing stored cities:', e);
      }
    }
    setSavedCities(DEFAULT_CITIES);
    localStorage.setItem('saved_cities', JSON.stringify(DEFAULT_CITIES));
    setActiveCity(DEFAULT_CITIES[0]);
  }, []);

  // Geolocation detection
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          const currentLocCity = {
            id: 'current-loc',
            name: '当前位置',
            latitude,
            longitude,
            timezone: 'auto',
            admin1: '定位服务',
            country: '本机坐标'
          };
          setSavedCities((prev) => {
            const updated = [currentLocCity, ...prev.filter((c) => c.id !== 'current-loc')];
            localStorage.setItem('saved_cities', JSON.stringify(updated));
            return updated;
          });
          setActiveCity(currentLocCity);
        },
        (err) => {
          console.warn('Geolocation prompt denied or error:', err);
        }
      );
    }
  }, []);

  // Fetch weather data when active city changes
  useEffect(() => {
    const getWeatherData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchWeatherData(activeCity.latitude, activeCity.longitude, activeCity.timezone);
        setWeatherData(data);
      } catch (err) {
        console.error('Failed to load weather data:', err);
        setError('无法加载天气数据，请检查网络连接。');
      } finally {
        setIsLoading(false);
      }
    };
    getWeatherData();
  }, [activeCity]);

  return (
    <DeviceFrame>
      <div className="weather-app">
        <BackgroundEffects category={weatherData?.current?.info?.category || 'cloudy'} />
        
        <CitySearch
          onSelectCity={(city) => setActiveCity(city)}
          savedCities={savedCities}
          onSaveCity={(city) => {
            if (savedCities.some((c) => c.id === city.id)) return;
            const updated = [...savedCities, city];
            setSavedCities(updated);
            localStorage.setItem('saved_cities', JSON.stringify(updated));
          }}
          onDeleteCity={(id) => {
            const updated = savedCities.filter((c) => c.id !== id);
            setSavedCities(updated);
            localStorage.setItem('saved_cities', JSON.stringify(updated));
            if (activeCity.id === id) {
              if (updated.length > 0) {
                setActiveCity(updated[0]);
              } else {
                setActiveCity(DEFAULT_CITIES[0]);
              }
            }
          }}
          activeCity={activeCity}
        />

        <div className="weather-content-scrollable">
          {isLoading ? (
            <div className="weather-skeleton">
              <div className="skeleton-line skeleton-title" />
              <div className="skeleton-line skeleton-temp" />
              <div className="skeleton-line skeleton-desc" />
              <div className="skeleton-card" />
              <div className="skeleton-card" />
            </div>
          ) : error ? (
            <div className="weather-error">
              <WeatherIcon name="cloudy" size={64} className="error-icon" />
              <p>{error}</p>
              <button className="retry-btn" onClick={() => setActiveCity({ ...activeCity })}>
                重新尝试
              </button>
            </div>
          ) : (
            weatherData && (
              <>
                {/* 1. Main Weather Header */}
                <header className="weather-header-info">
                  <div className="header-location">
                    <h1 className="city-title">{activeCity.name}</h1>
                    {activeCity.id === 'current-loc' && (
                      <WeatherIcon name="location" size={14} className="current-location-icon" />
                    )}
                  </div>
                  <div className="header-temp-val">{weatherData.current.temp}°</div>
                  <div className="header-desc">{weatherData.current.info.text}</div>
                  <div className="header-hi-lo">
                    <span>最高 {weatherData.daily[0].tempMax}°</span>
                    <span>最低 {weatherData.daily[0].tempMin}°</span>
                  </div>
                </header>

                {/* 2. Hourly Forecast Panel */}
                <HourlyForecast hourlyData={weatherData.hourly} />

                {/* 3. Daily Forecast (10-Day) Panel */}
                <DailyForecast 
                  dailyData={weatherData.daily} 
                  currentTemp={weatherData.current.temp} 
                />

                {/* 4. Weather details Grid */}
                <WeatherDetails details={weatherData.details} />
                
                {/* Footer space to prevent content cut off by safe-area/home bar */}
                <div className="app-footer-spacer" />
              </>
            )
          )}
        </div>
      </div>
    </DeviceFrame>
  );
}

export default App;
