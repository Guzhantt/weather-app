import React, { useState, useEffect } from 'react';

export const DeviceFrame = ({ children }) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setTime(`${hours}:${minutes}`);
    };

    updateClock();
    const interval = setInterval(updateClock, 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="phone-wrapper">
      {/* Real iPhone physical frame - visible on desktop */}
      <div className="phone-bezel">
        {/* Buttons on the sides */}
        <div className="phone-btn phone-btn-silent" />
        <div className="phone-btn phone-btn-volup" />
        <div className="phone-btn phone-btn-voldown" />
        <div className="phone-btn phone-btn-power" />

        <div className="phone-screen">
          {/* iOS Top Status Bar */}
          <div className="ios-status-bar">
            <span className="ios-time">{time}</span>
            
            {/* Apple Dynamic Island */}
            <div className="dynamic-island">
              <div className="island-camera" />
            </div>

            <div className="ios-icons">
              {/* Cellular Signal Icon */}
              <svg viewBox="0 0 100 100" className="ios-stat-icon signal-icon">
                <rect x="10" y="70" width="12" height="20" rx="2" fill="currentColor" />
                <rect x="30" y="55" width="12" height="35" rx="2" fill="currentColor" />
                <rect x="50" y="35" width="12" height="55" rx="2" fill="currentColor" />
                <rect x="70" y="15" width="12" height="75" rx="2" fill="currentColor" />
              </svg>
              
              {/* Wifi Icon */}
              <svg viewBox="0 0 24 24" className="ios-stat-icon wifi-icon" fill="currentColor">
                <path d="M12 21a2 2 0 1 1-2-2 2 2 0 0 1 2 2zm0-5a5 5 0 0 0-4.24-2.38L12 18.5l4.24-4.88A5 5 0 0 0 12 16zm0-5a10 10 0 0 0-8.48-4.75L12 18.5l8.48-12.25A10 10 0 0 0 12 11zm0-5a15 15 0 0 0-12.72-7.13L12 18.5 24.72 6.37A15 15 0 0 0 12 6z" />
              </svg>
              
              {/* Battery Icon */}
              <div className="battery-container">
                <div className="battery-pill">
                  <div className="battery-level" style={{ width: '88%' }} />
                </div>
                <div className="battery-tip" />
              </div>
            </div>
          </div>

          {/* Actual weather app content viewport */}
          <div className="app-viewport">
            {children}
          </div>

          {/* iOS Bottom Home Indicator */}
          <div className="ios-home-indicator-container">
            <div className="ios-home-indicator" />
          </div>
        </div>
      </div>
      
      {/* Background visual description text (desktop only) */}
      <div className="desktop-hints">
        <h3> iOS 天气模拟器</h3>
        <p>支持搜索全球城市、自动定位、保存常驻城市，并且背景随天气状态动态变化。</p>
        <p className="small-text">在宽屏设备上以 iPhone 界面运行，缩窄浏览器或在手机上访问将自动全屏适配。</p>
      </div>
    </div>
  );
};
