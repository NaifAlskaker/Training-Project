import React, { useState } from "react";
import Header from "./components/Header/Header.jsx";
import QuestForm from "./components/QuestForm/QuestForm.jsx";
import QuestList from "./components/QuestList/QuestList.jsx";

const initialQuests = [
  {
    id: 1,
    title: "Finish React quiz component",
    type: "epic",
    xp: 50,
    completed: false,
  },
  {
    id: 2,
    title: "Review teammate's branch",
    type: "side-quest",
    xp: 20,
    completed: false,
  },
  {
    id: 3,
    title: "Write dashboard tests",
    type: "daily",
    xp: 30,
    completed: false,
  },
];

export default function App() {
  const [quests, setQuests] = useState(initialQuests);

  function addQuest(title, type) {
    const xpByType = { daily: 30, "side-quest": 20, epic: 50 };
    const newQuest = {
      id: Date.now(),
      title,
      type,
      xp: xpByType[type],
      completed: false,
    };
    setQuests((prev) => [...prev, newQuest]);
  }

  function toggleComplete(id) {
    setQuests((prev) =>
      prev.map((q) => (q.id === id ? { ...q, completed: !q.completed } : q)),
    );
  }

  function deleteQuest(id) {
    setQuests((prev) => prev.filter((q) => q.id !== id));
  }

  const totalXp = quests
    .filter((q) => q.completed)
    .reduce((sum, q) => sum + q.xp, 0);

  return (
    <div className="app-container">
      <Header totalXp={totalXp} />
      <QuestForm onAddQuest={addQuest} />
      <QuestList
        quests={quests}
        onToggleComplete={toggleComplete}
        onDeleteQuest={deleteQuest}
      />
    </div>
  );
}
