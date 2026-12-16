import React from 'react';
import { WeatherIcon } from './WeatherIcons';

export const DailyForecast = ({ dailyData, currentTemp }) => {
  if (!dailyData || dailyData.length === 0) return null;

  // Find absolute weekly min and max to scale the range bars
  const minTempList = dailyData.map(d => d.tempMin);
  const maxTempList = dailyData.map(d => d.tempMax);
  const weeklyMin = Math.min(...minTempList);
  const weeklyMax = Math.max(...maxTempList);
  const weeklyRange = weeklyMax - weeklyMin;

  return (
    <div className="glass-panel daily-forecast-panel">
      <div className="panel-header">
        <span className="panel-title">10天预报</span>
      </div>
      
      <div className="daily-list">
        {dailyData.map((day, index) => {
          const isToday = index === 0;
          
          // Calculate percentages for the range bar
          const leftPct = weeklyRange > 0 ? ((day.tempMin - weeklyMin) / weeklyRange) * 100 : 0;
          const widthPct = weeklyRange > 0 ? ((day.tempMax - day.tempMin) / weeklyRange) * 100 : 100;
          
          // Calculate dot position for current temp on today's bar
          let dotLeft = 0;
          if (isToday && currentTemp !== undefined && day.tempMax !== day.tempMin) {
            // Constrain currentTemp between dailyMin and dailyMax just in case
            const clampedTemp = Math.max(day.tempMin, Math.min(day.tempMax, currentTemp));
            dotLeft = ((clampedTemp - day.tempMin) / (day.tempMax - day.tempMin)) * 100;
          }

          return (
            <div key={index} className="daily-row">
              <span className="daily-day-label">{day.dayLabel}</span>
              
              <div className="daily-icon-group">
                <WeatherIcon name={day.info.icon} size={22} className="daily-weather-icon" />
                {day.pop > 15 && (
                  <span className="daily-pop-label">{day.pop}%</span>
                )}
              </div>
              
              <span className="daily-temp-label min-temp">{day.tempMin}°</span>
              
              {/* iOS-style range bar */}
              <div className="daily-range-bar-wrapper">
                <div className="daily-range-bar-track">
                  <div
                    className="daily-range-bar-fill"
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                    }}
                  >
                    {isToday && (
                      <div
                        className="daily-range-dot"
                        style={{
                          left: `${dotLeft}%`,
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>
              
              <span className="daily-temp-label max-temp">{day.tempMax}°</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
