import React from 'react';
import "./Header.Style.css";


const Header = ({ level = 1, xp = 0, maxXp = 100, coins = 0, onOpenShop, currentAvatar = "🧙‍♂️" }) => {
  const xpPercentage = Math.min((xp / maxXp) * 100, 100);

  const getLevelBadge = (lvl) => {
    if (lvl <= 2) return { name: "WOLF TIER", icon: "🐺" };
    if (lvl <= 4) return { name: "WARRIOR TIER", icon: "⚔️" };
    return { name: "DRAGON TIER", icon: "🐲" };
  };

  const badge = getLevelBadge(level);

  return (
    <header className="pixel-header">
      {}
      <div className="pixel-floor"></div>

      {}
     

      <div className="game-title-container">
        <h1 className="game-title">QUEST LOG</h1>
      </div>

      <div className="player-stats-box">
        <div className="stats-bars">
          
          <div className="level-badge-container">
            <span className="badge-icon">{badge.icon}</span>
            <span className="badge-name">{badge.name}</span>
          </div>

          <div className="stat-row">
            <span className="stat-label">LVL {level}</span>
            
            <div className="pixel-bar-wrapper">
              <div 
                className="moving-avatar" 
                style={{ left: `calc(${xpPercentage}% - 16px)` }}
              >
                {currentAvatar}
              </div>
              <div className="pixel-bar-container">
                <div className="pixel-bar xp-bar" style={{ width: `${xpPercentage}%` }}></div>
              </div>
            </div>

            <span className="xp-text">{xp}/{maxXp} XP</span>
          </div>

          <div className="economy-row">
            <div className="coins-box">
              <span className="coin-icon">🪙</span>
              <span className="coin-count">{coins}C</span>
            </div>
            
            <button className="shop-btn" onClick={onOpenShop}>
              🛒 SHOP
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;