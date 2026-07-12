import { useState } from "react";
import Header from "./components/Header/Header";
import QuestForm from "./components/QuestForm/QuestForm";
import QuestList from "./components/QuestList/QuestList";
import "./App.css";
import QuestCard from "./components/QuestCard/QuestCard";
import Shop from "./components/Shop/Shop";

function App() {
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);
  const [coins, setCoins] = useState(0);
const [isShopOpen, setIsShopOpen] = useState(false);
const [currentAvatar, setCurrentAvatar] = useState("🧙‍♂️");
const [ownedAvatars, setOwnedAvatars] = useState(["🧙‍♂️"]);

const handleBuyOrEquipAvatar = (avatar, price) => {
  if (ownedAvatars.includes(avatar)) {
    setCurrentAvatar(avatar);
    return;
  }

  if (coins >= price) {
    setCoins((prev) => prev - price);
    setOwnedAvatars((prev) => [...prev, avatar]);
    setCurrentAvatar(avatar);
  }
};
  const maxXp = 100;

  const [quests, setQuests] = useState([
    {
      id: 1,
      title: "Defeat the Room Dust",
      type: "daily",
      xp: 10,
      completed: false,
    },
    {
      id: 2,
      title: "Present the Pixel Project",
      type: "epic",
      xp: 50,
      completed: false,
    },
  ]);

  const handleAddQuest = (quest) => {
    setQuests((prev) => [...prev, quest]);
  };

  const handleDeleteQuest = (id) => {
    setQuests((prev) => prev.filter((quest) => quest.id !== id));
  };

  const handleCompleteQuest = (id) => {
    const quest = quests.find((q) => q.id === id);

    if (!quest) return;

    setQuests((prev) =>
      prev.map((q) =>
        q.id === id
          ? { ...q, completed: !q.completed }
          : q
      )
    );

    if (!quest.completed) {
      let newXp = xp + quest.xp;
      let newCoins = coins + quest.xp;

      if (newXp >= maxXp) {
        setLevel((prev) => prev + 1);
        newXp -= maxXp;
        newCoins += 100;
      }

      setXp(newXp);
      setCoins(newCoins);
    } else {
      setXp((prev) => Math.max(prev - quest.xp, 0));
      setCoins((prev) => Math.max(prev - quest.xp, 0));
    }
  };

  return (
    <div className="game-world">
      <div className="cloud c1"></div>
      <div className="cloud c2"></div>
      <div className="cloud c3"></div>

      <Header
        level={level}
        xp={xp}
        maxXp={maxXp}
        coins={coins}
        currentAvatar={currentAvatar}
        onOpenShop={() => setIsShopOpen(true)}
      />

       <Shop 
        isOpen={isShopOpen} 
        onClose={() => setIsShopOpen(false)} 
        coins={coins} 
        currentAvatar={currentAvatar}
        ownedAvatars={ownedAvatars} 
        onBuyAvatar={handleBuyOrEquipAvatar}
      />

      <main className="main-content">
        <QuestForm addQuest={handleAddQuest} />

        <QuestList
          quests={quests}
          onToggleComplete={handleCompleteQuest}
          onDeleteQuest={handleDeleteQuest}
        />

        <div className="pixel-tree-round tree-l1"></div>
        <div className="pixel-tree-pine tree-l2"></div>
        <div className="pixel-tree-bush tree-l3"></div>

        <div className="pixel-tree-round tree-r1"></div>
        <div className="pixel-tree-pine tree-r2"></div>
        <div className="pixel-tree-bush tree-r3"></div>
      </main>

      <div className="ground"></div>
    </div>
  );
}

export default App;