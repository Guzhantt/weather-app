import React, { useEffect, useState } from 'react';

export const BackgroundEffects = ({ category }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate randomized particles when category changes to give a natural feel
    const newParticles = [];
    
    if (category === 'rainy' || category === 'thunderstorm') {
      // Generate raindrops
      for (let i = 0; i < 40; i++) {
        newParticles.push({
          id: i,
          left: `${Math.random() * 100}%`,
          delay: `${Math.random() * 2}s`,
          duration: `${0.8 + Math.random() * 0.8}s`,
          opacity: 0.2 + Math.random() * 0.5,
          length: `${15 + Math.random() * 20}px`,
        });
      }
    } else if (category === 'snowy') {
      // Generate snowflakes
      for (let i = 0; i < 30; i++) {
        newParticles.push({
          id: i,
          left: `${Math.random() * 100}%`,
          delay: `${Math.random() * 5}s`,
          duration: `${3 + Math.random() * 4}s`,
          opacity: 0.3 + Math.random() * 0.6,
          size: `${4 + Math.random() * 6}px`,
          blur: `${Math.random() * 1}px`,
        });
      }
    } else if (category === 'night' || category === 'night-cloudy') {
      // Generate stars
      for (let i = 0; i < 40; i++) {
        newParticles.push({
          id: i,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 70}%`,
          delay: `${Math.random() * 4}s`,
          duration: `${1.5 + Math.random() * 3}s`,
          size: `${1 + Math.random() * 2}px`,
        });
      }
    } else if (category === 'cloudy') {
      // Generate clouds
      for (let i = 0; i < 4; i++) {
        newParticles.push({
          id: i,
          top: `${10 + Math.random() * 40}%`,
          delay: `${-Math.random() * 30}s`,
          duration: `${40 + Math.random() * 30}s`,
          scale: 0.8 + Math.random() * 0.6,
          opacity: 0.15 + Math.random() * 0.15,
        });
      }
    }

    setParticles(newParticles);
  }, [category]);

  // Render appropriate DOM elements based on weather category
  return (
    <div className={`weather-bg-container bg-${category}`}>
      {/* Ambient gradient overlay */}
      <div className="weather-bg-gradient" />

      {/* Dynamic weather-specific layers */}
      
      {/* 1. Sunny Sunrays */}
      {category === 'sunny' && (
        <div className="sun-effect">
          <div className="sun-glow" />
          <div className="sun-ray ray-1" />
          <div className="sun-ray ray-2" />
        </div>
      )}

      {/* 2. Rainy Particles */}
      {(category === 'rainy' || category === 'thunderstorm') && (
        <div className="rain-container">
          {particles.map((p) => (
            <div
              key={p.id}
              className="raindrop"
              style={{
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.duration,
                opacity: p.opacity,
                height: p.length,
              }}
            />
          ))}
        </div>
      )}

      {/* 3. Snowy Particles */}
      {category === 'snowy' && (
        <div className="snow-container">
          {particles.map((p) => (
            <div
              key={p.id}
              className="snowflake"
              style={{
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.duration,
                opacity: p.opacity,
                width: p.size,
                height: p.size,
                filter: `blur(${p.blur})`,
              }}
            />
          ))}
        </div>
      )}

      {/* 4. Twinkling Stars (Night) */}
      {(category === 'night' || category === 'night-cloudy') && (
        <div className="stars-container">
          {particles.map((p) => (
            <div
              key={p.id}
              className="twinkle-star"
              style={{
                left: p.left,
                top: p.top,
                animationDelay: p.delay,
                animationDuration: p.duration,
                width: p.size,
                height: p.size,
              }}
            />
          ))}
          {/* Add a glowing crescent moon */}
          <div className="moon-glow" />
          <div className="moon" />
        </div>
      )}

      {/* 5. Floating Clouds */}
      {(category === 'cloudy' || category === 'night-cloudy' || category === 'foggy') && (
        <div className="clouds-container">
          {category === 'cloudy' && particles.map((p) => (
            <div
              key={p.id}
              className="floating-cloud"
              style={{
                top: p.top,
                animationDelay: p.delay,
                animationDuration: p.duration,
                transform: `scale(${p.scale})`,
                opacity: p.opacity,
              }}
            />
          ))}
          {/* Static foggy mist overlay */}
          {category === 'foggy' && (
            <div className="fog-mist" />
          )}
        </div>
      )}

      {/* 6. Thunderstorm Lightning Flash */}
      {category === 'thunderstorm' && (
        <div className="lightning-overlay" />
      )}
    </div>
  );
};
