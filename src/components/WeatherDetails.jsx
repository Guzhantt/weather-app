import React from 'react';
import { WeatherIcon } from './WeatherIcons';

export const WeatherDetails = ({ details }) => {
  if (!details) return null;

  const {
    uvIndex = 0,
    visibility = 10,
    humidity = 50,
    pressure = 1013,
    feelsLike = 20,
    windSpeed = 10,
    windDir = 0,
    sunrise = '06:00',
    sunset = '18:00',
  } = details;

  // UV index level interpreter
  const getUvLevel = (uv) => {
    if (uv <= 2) return { level: '低', desc: '今天余下时间均为低水平。' };
    if (uv <= 5) return { level: '中等', desc: '中午时段请注意适当防晒。' };
    if (uv <= 7) return { level: '高', desc: '请涂抹防晒霜并遮阳。' };
    if (uv <= 10) return { level: '极高', desc: '尽量避免在强光下曝晒。' };
    return { level: '超强', desc: '极高强度的紫外线，注意保护。' };
  };

  const uv = getUvLevel(uvIndex);

  // Wind direction compass translation
  const getWindDirectionName = (deg) => {
    const directions = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'];
    const index = Math.round(((deg % 360) / 45)) % 8;
    return directions[index];
  };

  const windDirection = getWindDirectionName(windDir);

  // Pressure sub-description
  const getPressureDesc = (hpa) => {
    if (hpa > 1020) return '高气压，天气晴朗稳定。';
    if (hpa < 1008) return '低气压，可能带来降水或风。';
    return '气压正常，当前天气稳定。';
  };

  return (
    <div className="details-grid">
      {/* 1. UV Index */}
      <div className="glass-panel detail-card">
        <div className="card-header">
          <WeatherIcon name="uv" size={16} className="card-header-icon" />
          <span className="card-title">紫外线指数</span>
        </div>
        <div className="card-body">
          <span className="card-value">{Math.round(uvIndex)}</span>
          <span className="card-value-label">{uv.level}</span>
        </div>
        <div className="card-footer">{uv.desc}</div>
      </div>

      {/* 2. Wind */}
      <div className="glass-panel detail-card">
        <div className="card-header">
          <WeatherIcon name="wind" size={16} className="card-header-icon" />
          <span className="card-title">风速</span>
        </div>
        <div className="card-body">
          <span className="card-value">{Math.round(windSpeed)}</span>
          <div className="card-value-sub">
            <span className="card-unit">千米/小时</span>
            <span className="wind-direction">
              <span 
                className="compass-arrow" 
                style={{ transform: `rotate(${windDir}deg)` }}
              >
                ↑
              </span>
              {windDirection}风
            </span>
          </div>
        </div>
        <div className="card-footer">阵风风速与平均风速相近。</div>
      </div>

      {/* 3. Sunrise & Sunset */}
      <div className="glass-panel detail-card">
        <div className="card-header">
          <WeatherIcon name="sunrise" size={16} className="card-header-icon" />
          <span className="card-title">日出</span>
        </div>
        <div className="card-body">
          <span className="card-value">{sunrise}</span>
        </div>
        <div className="card-footer">日落时间为 {sunset}。</div>
      </div>

      {/* 4. Feels Like */}
      <div className="glass-panel detail-card">
        <div className="card-header">
          <WeatherIcon name="clear" size={16} className="card-header-icon" />
          <span className="card-title">体感温度</span>
        </div>
        <div className="card-body">
          <span className="card-value">{feelsLike}°</span>
        </div>
        <div className="card-footer">实际温度为 {feelsLike}°，风速与湿度带来轻微影响。</div>
      </div>

      {/* 5. Humidity */}
      <div className="glass-panel detail-card">
        <div className="card-header">
          <WeatherIcon name="humidity" size={16} className="card-header-icon" />
          <span className="card-title">湿度</span>
        </div>
        <div className="card-body">
          <span className="card-value">{humidity}%</span>
        </div>
        <div className="card-footer">当前的露点温度约为 {Math.round(feelsLike - (100 - humidity)/5)}°。</div>
      </div>

      {/* 6. Visibility */}
      <div className="glass-panel detail-card">
        <div className="card-header">
          <WeatherIcon name="visibility" size={16} className="card-header-icon" />
          <span className="card-title">能见度</span>
        </div>
        <div className="card-body">
          <span className="card-value">{visibility}</span>
          <span className="card-unit">公里</span>
        </div>
        <div className="card-footer">今日视野开阔，能见度良好。</div>
      </div>

      {/* 7. Pressure */}
      <div className="glass-panel detail-card">
        <div className="card-header">
          <WeatherIcon name="pressure" size={16} className="card-header-icon" />
          <span className="card-title">气压</span>
        </div>
        <div className="card-body">
          <span className="card-value">{pressure}</span>
          <span className="card-unit">百帕</span>
        </div>
        <div className="card-footer">{getPressureDesc(pressure)}</div>
      </div>
    </div>
  );
};
