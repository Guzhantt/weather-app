import React from 'react';
import { WeatherIcon } from './WeatherIcons';

export const HourlyForecast = ({ hourlyData }) => {
  if (!hourlyData || hourlyData.length === 0) return null;

  // Find max precipitation probability to show summary text
  const maxPop = Math.max(...hourlyData.map(h => h.pop || 0));

  return (
    <div className="glass-panel hourly-forecast-panel">
      <div className="panel-header">
        <span className="panel-title">每小时预报</span>
        {maxPop > 10 && (
          <span className="panel-subtitle">
            降雨概率最高达 {maxPop}%
          </span>
        )}
      </div>
      
      <div className="hourly-scroll-container">
        {hourlyData.map((hour, index) => {
          const isPopVisible = hour.pop > 10;
          
          return (
            <div key={index} className="hourly-item">
              <span className="hourly-time">{hour.hourLabel}</span>
              
              <div className="hourly-icon-wrapper">
                <WeatherIcon name={hour.info.icon} size={28} className="hourly-weather-icon" />
                {isPopVisible && (
                  <span className="hourly-pop">{hour.pop}%</span>
                )}
              </div>
              
              <span className="hourly-temp">{hour.temp}°</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
