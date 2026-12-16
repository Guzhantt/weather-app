import React, { useState, useEffect, useRef } from 'react';
import { searchCities, fetchWeatherData } from '../services/weatherApi';
import { WeatherIcon } from './WeatherIcons';

export const CitySearch = ({ onSelectCity, savedCities, onSaveCity, onDeleteCity, activeCity }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [savedCitiesWeather, setSavedCitiesWeather] = useState({});
  const inputRef = useRef(null);

  // Fetch weather for all saved cities to display them as beautiful iOS cards
  useEffect(() => {
    const fetchSavedWeather = async () => {
      const weatherData = {};
      for (const city of savedCities) {
        try {
          // Cache check or fetch
          const data = await fetchWeatherData(city.latitude, city.longitude, city.timezone);
          weatherData[city.id] = {
            temp: data.current.temp,
            info: data.current.info,
            tempMax: data.daily[0].tempMax,
            tempMin: data.daily[0].tempMin,
          };
        } catch (e) {
          console.error('Error fetching saved city weather:', e);
        }
      }
      setSavedCitiesWeather(weatherData);
    };

    if (savedCities.length > 0) {
      fetchSavedWeather();
    }
  }, [savedCities]);

  // Debounced geocoding search
  useEffect(() => {
    if (query.trim().length < 1) {
      setResults([]);
      return;
    }

    const delayDebounce = setTimeout(async () => {
      setIsLoading(true);
      const searchResults = await searchCities(query);
      setResults(searchResults);
      setIsLoading(false);
    }, 400); // 400ms debounce

    return () => clearTimeout(delayDebounce);
  }, [query]);

  const handleOpenSearch = () => {
    setIsOpen(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleCloseSearch = () => {
    setIsOpen(false);
    setQuery('');
    setResults([]);
  };

  const handleSelectCity = (city) => {
    onSelectCity(city);
    handleCloseSearch();
  };

  return (
    <div className="search-component">
      {/* iOS style Search Trigger Bar */}
      <div className="search-bar-trigger" onClick={handleOpenSearch}>
        <WeatherIcon name="search" size={16} className="search-trigger-icon" />
        <span className="search-trigger-placeholder">搜索城市...</span>
        <div className="list-icon-btn">
          <WeatherIcon name="list" size={18} />
        </div>
      </div>

      {/* Full screen iOS slide-up search panel */}
      {isOpen && (
        <div className="search-overlay">
          {/* Header */}
          <div className="search-header">
            <div className="search-input-wrapper">
              <WeatherIcon name="search" size={16} className="search-input-icon" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索城市或地区"
                className="search-input"
              />
              {query && (
                <button className="clear-search-btn" onClick={() => setQuery('')}>
                  ✕
                </button>
              )}
            </div>
            <button className="cancel-search-btn" onClick={handleCloseSearch}>
              取消
            </button>
          </div>

          {/* Results or Saved Cities */}
          <div className="search-body">
            {isLoading ? (
              <div className="search-loading">
                <div className="spinner" />
                <p>正在寻找城市...</p>
              </div>
            ) : query.trim().length > 0 ? (
              /* Search results */
              <div className="search-results">
                {results.length > 0 ? (
                  results.map((city) => (
                    <div
                      key={city.id}
                      className="search-result-item"
                      onClick={() => handleSelectCity(city)}
                    >
                      <div className="result-info">
                        <span className="result-name">{city.name}</span>
                        <span className="result-region">
                          {city.admin1 ? `${city.admin1}, ` : ''}
                          {city.country}
                        </span>
                      </div>
                      <div className="result-action">
                        {savedCities.some(sc => sc.id === city.id) ? (
                          <span className="saved-badge">已保存</span>
                        ) : (
                          <button
                            className="add-city-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSaveCity(city);
                            }}
                          >
                            <WeatherIcon name="plus" size={14} />
                            添加
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-results">
                    <p>未找到匹配的城市</p>
                  </div>
                )}
              </div>
            ) : (
              /* Saved cities list, mimicking iOS Weather Hub */
              <div className="saved-cities-list">
                <h3 className="section-title">我的城市</h3>
                {savedCities.length > 0 ? (
                  <div className="saved-cards-container">
                    {savedCities.map((city) => {
                      const weather = savedCitiesWeather[city.id];
                      const isCurrent = activeCity.id === city.id;
                      
                      return (
                        <div
                          key={city.id}
                          className={`saved-city-card bg-${weather?.info?.category || 'cloudy'} ${isCurrent ? 'active-card' : ''}`}
                          onClick={() => handleSelectCity(city)}
                        >
                          <div className="card-left">
                            <div className="city-name-group">
                              <span className="city-title">{city.name}</span>
                              {city.id === 'current-loc' && (
                                <WeatherIcon name="location" size={12} className="loc-badge-icon" />
                              )}
                            </div>
                            <span className="city-subtitle">
                              {city.admin1 ? `${city.admin1}, ` : ''}
                              {city.country}
                            </span>
                            <span className="card-weather-desc">
                              {weather ? weather.info.text : '加载中...'}
                            </span>
                          </div>
                          
                          <div className="card-right">
                            {weather ? (
                              <>
                                <span className="card-temp">{weather.temp}°</span>
                                <div className="card-hi-lo">
                                  <span>高: {weather.tempMax}°</span>
                                  <span>低: {weather.tempMin}°</span>
                                </div>
                              </>
                            ) : (
                              <div className="card-skeleton-temp" />
                            )}
                            
                            {/* Delete button (prevent delete for default current location if we want to guard it) */}
                            {city.id !== 'current-loc' && (
                              <button
                                className="delete-city-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onDeleteCity(city.id);
                                }}
                                title="删除城市"
                              >
                                <WeatherIcon name="trash" size={14} />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="empty-saved">
                    <p>没有已保存的城市</p>
                    <p className="subtitle">搜索并添加城市以快速查看天气</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
