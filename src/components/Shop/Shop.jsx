import React from 'react';
import './Shop.css';

const Shop = ({ isOpen, onClose, coins, onBuyAvatar, currentAvatar, ownedAvatars = [] }) => {
  if (!isOpen) return null;

  const shopItems = [
    { id: 1, name: "Farmer", icon: "🧑‍🌾", cost: 10 },
    { id: 2, name: "Wizard", icon: "🧙‍♂️", cost: 20 },
    { id: 3, name: "Elf Archer", icon: "🧝", cost: 30 },
    { id: 4, name: "Paladin", icon: "🛡️", cost: 40 },
    { id: 5, name: "Robot", icon: "🤖", cost: 50 },
    { id: 6, name: "Golem", icon: "🗿", cost: 60 },
    { id: 7, name: "Alien", icon: "👽", cost: 70 },
    { id: 8, name: "Pirate", icon: "🏴‍☠️", cost: 80 },
    { id: 9, name: "Ninja", icon: "🥷", cost: 90 },
    { id: 10, name: "Minotaur", icon: "🐂", cost: 100 },
    { id: 11, name: "Viking", icon: "🧔", cost: 110 },
    { id: 12, name: "Princess", icon: "👸", cost: 120 },
    { id: 13, name: "Dragon", icon: "🐲", cost: 150 },
    { id: 14, name: "Astronaut", icon: "🧑‍🚀", cost: 180 },
    { id: 15, name: "Cyberpunk", icon: "😎", cost: 200 }
  ];

  return (
    <div className="shop-overlay">
      <div className="shop-modal">
        <div className="shop-header">
          <h2>🏪 PIXEL SHOP</h2>
          <span className="shop-balance">Balance: 🪙{coins}C</span>
          <button className="close-btn" onClick={onClose}>X</button>
        </div>

        <div className="shop-grid">
          {shopItems.map(item => {
            const isEquipped = currentAvatar === item.icon;
            const isOwned = ownedAvatars.includes(item.icon); // هل اللاعب يملكه؟
            
            return (
              <div key={item.id} className={`shop-card ${isEquipped ? 'active-item' : ''}`}>
                <div className="item-icon">{item.icon}</div>
                <div className="item-name">{item.name}</div>
                
                <button 
                  className={`buy-btn ${isEquipped ? 'equipped' : isOwned ? 'owned' : ''}`}
                  disabled={!isOwned && coins < item.cost} // تعطيل فقط لو مو ملكه وما عنده فلوس
                  onClick={() => onBuyAvatar(item.icon, item.cost)}
                >
                  {isEquipped ? "Equipped" : isOwned ? "Equip" : `🪙 ${item.cost}C`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Shop;