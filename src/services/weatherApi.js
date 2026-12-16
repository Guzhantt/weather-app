// Open-Meteo API Integration for Weather App

// WMO weather code mapping to Chinese descriptions and dynamic background types
export const getWeatherInfo = (code, isDay = 1) => {
  const mapping = {
    0: { text: '晴', category: 'sunny', icon: 'clear' },
    1: { text: '晴间多云', category: 'cloudy', icon: 'partly-cloudy' },
    2: { text: '多云', category: 'cloudy', icon: 'partly-cloudy' },
    3: { text: '阴', category: 'cloudy', icon: 'cloudy' },
    45: { text: '雾', category: 'foggy', icon: 'fog' },
    48: { text: '雾凇', category: 'foggy', icon: 'fog' },
    51: { text: '毛毛雨', category: 'rainy', icon: 'drizzle' },
    53: { text: '中度毛毛雨', category: 'rainy', icon: 'drizzle' },
    55: { text: '重度毛毛雨', category: 'rainy', icon: 'drizzle' },
    56: { text: '冻毛毛雨', category: 'rainy', icon: 'drizzle' },
    57: { text: '重度冻毛毛雨', category: 'rainy', icon: 'drizzle' },
    61: { text: '小雨', category: 'rainy', icon: 'rain' },
    63: { text: '中雨', category: 'rainy', icon: 'rain' },
    65: { text: '大雨', category: 'rainy', icon: 'rain-heavy' },
    66: { text: '冻雨', category: 'rainy', icon: 'rain' },
    67: { text: '强冻雨', category: 'rainy', icon: 'rain-heavy' },
    71: { text: '小雪', category: 'snowy', icon: 'snow' },
    73: { text: '中雪', category: 'snowy', icon: 'snow' },
    75: { text: '大雪', category: 'snowy', icon: 'snow-heavy' },
    77: { text: '雪粒', category: 'snowy', icon: 'snow' },
    80: { text: '阵雨', category: 'rainy', icon: 'showers' },
    81: { text: '中度阵雨', category: 'rainy', icon: 'showers' },
    82: { text: '强阵雨', category: 'rainy', icon: 'showers' },
    85: { text: '阵雪', category: 'snowy', icon: 'snow' },
    86: { text: '大阵雪', category: 'snowy', icon: 'snow-heavy' },
    95: { text: '雷阵雨', category: 'thunderstorm', icon: 'thunderstorm' },
    96: { text: '雷阵雨伴有冰雹', category: 'thunderstorm', icon: 'thunderstorm' },
    99: { text: '强雷阵雨伴有冰雹', category: 'thunderstorm', icon: 'thunderstorm' },
  };

  const info = mapping[code] || { text: '未知天气', category: 'cloudy', icon: 'cloudy' };
  
  // Update category to 'night' if it is clear and nighttime
  if (!isDay && info.category === 'sunny') {
    return { ...info, category: 'night', text: '晴朗 (夜间)' };
  } else if (!isDay && info.category === 'cloudy' && code <= 1) {
    return { ...info, category: 'night-cloudy', text: '多云 (夜间)' };
  }
  
  return info;
};

/**
 * Searches cities using Open-Meteo Geocoding API
 * @param {string} query City name in Chinese or English
 * @returns {Promise<Array>} List of matching cities
 */
export const searchCities = async (query) => {
  if (!query || query.trim().length < 1) return [];
  
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=8&language=zh&format=json`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Geocoding API response error');
    
    const data = await response.json();
    if (!data.results) return [];
    
    return data.results.map(city => ({
      id: city.id,
      name: city.name,
      country: city.country || '',
      admin1: city.admin1 || '',
      latitude: city.latitude,
      longitude: city.longitude,
      timezone: city.timezone || 'Asia/Shanghai',
      countryCode: city.country_code || '',
    }));
  } catch (error) {
    console.error('Error searching cities:', error);
    return [];
  }
};

/**
 * Fetches current, hourly and daily weather forecast data for coordinates
 * @param {number} latitude 
 * @param {number} longitude 
 * @param {string} timezone 
 * @returns {Promise<Object>} Formatted weather data
 */
export const fetchWeatherData = async (latitude, longitude, timezone = 'auto') => {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,weather_code,pressure_msl,uv_index,visibility,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_probability_max,wind_speed_10m_max&timezone=${encodeURIComponent(timezone)}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Weather API response error');
    
    const data = await response.json();
    
    // Parse response
    const current = {
      temp: Math.round(data.current.temperature_2m),
      feelsLike: Math.round(data.current.apparent_temperature),
      humidity: data.current.relative_humidity_2m,
      isDay: data.current.is_day,
      weatherCode: data.current.weather_code,
      windSpeed: data.current.wind_speed_10m,
      windDir: data.current.wind_direction_10m,
      pressure: Math.round(data.current.pressure_msl),
      cloudCover: data.current.cloud_cover,
      info: getWeatherInfo(data.current.weather_code, data.current.is_day),
    };

    // Hourly forecast (next 24 hours starting from current hour)
    const currentHourIndex = new Date().getHours();
    const hourlyList = [];
    // Open-Meteo hourly lists 168 hours. Let's slice the next 24 hours.
    // To match actual local hour, we can check matching time or take 24 items starting from current hour.
    const nowTimeStr = new Date().toISOString().substring(0, 13); // "YYYY-MM-DDTHH"
    let startIndex = data.hourly.time.findIndex(t => t.startsWith(nowTimeStr));
    if (startIndex === -1) startIndex = 0;

    for (let i = startIndex; i < startIndex + 24; i++) {
      if (i >= data.hourly.time.length) break;
      const date = new Date(data.hourly.time[i]);
      hourlyList.push({
        time: data.hourly.time[i],
        hourLabel: date.getHours() === new Date().getHours() ? '现在' : `${date.getHours()}:00`,
        temp: Math.round(data.hourly.temperature_2m[i]),
        weatherCode: data.hourly.weather_code[i],
        pop: data.hourly.precipitation_probability[i],
        info: getWeatherInfo(data.hourly.weather_code[i], 1), // assume day icons for hourly list
        uvIndex: data.hourly.uv_index[i],
        visibility: Math.round(data.hourly.visibility[i] / 1000), // convert to km
        windSpeed: data.hourly.wind_speed_10m[i],
      });
    }

    // Daily forecast (next 7 days)
    const dailyList = [];
    for (let i = 0; i < data.daily.time.length; i++) {
      const date = new Date(data.daily.time[i]);
      const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
      const dayLabel = i === 0 ? '今天' : days[date.getDay()];
      
      dailyList.push({
        date: data.daily.time[i],
        dayLabel,
        weatherCode: data.daily.weather_code[i],
        tempMax: Math.round(data.daily.temperature_2m_max[i]),
        tempMin: Math.round(data.daily.temperature_2m_min[i]),
        sunrise: data.daily.sunrise[i].split('T')[1],
        sunset: data.daily.sunset[i].split('T')[1],
        uvMax: Math.round(data.daily.uv_index_max[i]),
        pop: data.daily.precipitation_probability_max[i],
        windMax: data.daily.wind_speed_10m_max[i],
        info: getWeatherInfo(data.daily.weather_code[i], 1),
      });
    }

    // Extracted detail values for cards (using current hour indices if hourly, or daily)
    const details = {
      uvIndex: data.hourly.uv_index[startIndex] || 0,
      visibility: Math.round((data.hourly.visibility[startIndex] || 10000) / 1000),
      humidity: current.humidity,
      pressure: current.pressure,
      feelsLike: current.feelsLike,
      windSpeed: current.windSpeed,
      windDir: current.windDir,
      sunrise: dailyList[0].sunrise,
      sunset: dailyList[0].sunset,
    };

    return {
      current,
      hourly: hourlyList,
      daily: dailyList,
      details,
      timezone: data.timezone,
      elevation: data.elevation,
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};
