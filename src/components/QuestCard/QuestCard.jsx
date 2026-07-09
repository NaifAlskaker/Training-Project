import { useState } from "react";
import "./QuestCard.css";

export default function QuestCard({ quest, onToggleComplete, onDeleteQuest }) {
  const [effect, setEffect] = useState("");
  const [flyXp, setFlyXp] = useState(false);

  const typeIcons = {
    epic: "🥇",
    "side-quest": "🥈",
    daily: "🥉",
  };

  const monsters = {
  epic: "🐦‍🔥",
  "side-quest": "🐉",
  daily: "🧌",
};

  function handleDoneClick() {
  onToggleComplete(quest.id);

  if (!quest.completed) {
    setEffect("success");
    setFlyXp(true);

    setTimeout(() => {
      setFlyXp(false);
    }, 1000);
  } else {
    setEffect("undo");
  }

  setTimeout(() => {
    setEffect("");
  }, 1200);
}

  return (
    <div className="quest-card">
      {effect === "success" && (
  <div className="celebration">
    <span className="confetti c1">🎉</span>
    <span className="confetti c2">✨</span>
    <span className="confetti c3">🎊</span>
    <span className="confetti c4">⭐</span>

    <span className="thumbs">👍</span>
  </div>
)}

{effect === "undo" && (
  <div className="celebration">
    <span className="confetti c1">😭</span>
    <span className="confetti c2">💔</span>
    <span className="confetti c3">😔</span>
    <span className="confetti c4">☹️</span>

    <span className="thumbs">👎</span>
  </div>
)}
      <div>
        <span className="monster">
          {quest.completed ? "☠️" : monsters[quest.type]}
        </span>

        <h3 className={quest.completed ? "completed-title" : ""}>
          {quest.title}
        </h3>

        <div className="quest-info">
          <span className={`type-badge ${quest.type}`}>
            <span>{typeIcons[quest.type]}</span>
            {quest.type === "side-quest" ? "side quest" : quest.type}
          </span>

          {!quest.completed && (
             <span className="xp-badge">
              +{quest.xp} XP
             </span>
           )}

          {flyXp && (
             <span className="xp-fly">
             +{quest.xp} XP
             </span>
        )}
        </div>
      </div>

      <div className="quest-actions">
        <button className="done-button" onClick={handleDoneClick}>
          {quest.completed ? "✕ Undo" : "✓ Done"}
        </button>

        <button className="delete-button" onClick={() => onDeleteQuest(quest.id)}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}