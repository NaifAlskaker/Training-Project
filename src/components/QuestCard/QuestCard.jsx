
import "./QuestCard.Style.css";
import { useState } from "react";
import phoenix from "../../assets/phoenix.png";
import dragon from "../../assets/dragon.png";
import ogre from "../../assets/ogre.png";
import skull from "../../assets/skull.png";

import thumbsUp from "../../assets/thumbs-up.png";
import happy1 from "../../assets/happy1.png";
import happy2 from "../../assets/happy2.png";

import thumbsDown from "../../assets/thumbs-down.png";
import sad1 from "../../assets/sad1.png";
import sad2 from "../../assets/sad2.png";

export default function QuestCard({ quest, onToggleComplete, onDeleteQuest }) {
  const [effect, setEffect] = useState("");
  const [flyXp, setFlyXp] = useState(false);

  const typeIcons = {
    epic: "🥇",
    "side-quest": "🥈",
    daily: "🥉",
  };

  const monsters = {
  epic: phoenix,
  "side-quest": dragon,
  daily: ogre,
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
    <img
      src={happy1}
      className="confetti celebration-face-one"
      alt="Happy face"
    />

    <img
      src={happy2}
      className="confetti celebration-face-two"
      alt="Happy face"
    />

    <img
      src={thumbsUp}
      className="thumbs"
      alt="Thumbs up"
    />
  </div>
)}

{effect === "undo" && (
  <div className="celebration">
    <img
      src={sad1}
      className="confetti celebration-face-one"
      alt="Sad face"
    />

    <img
      src={sad2}
      className="confetti celebration-face-two"
      alt="Sad face"
    />

    <img
      src={thumbsDown}
      className="thumbs"
      alt="Thumbs down"
    />
  </div>
)}

      <div>
        {quest.completed ? (
  <img
  src={skull}
  alt="dead"
  className="monster-dead"
/>
) : (
  <img
    className="monster"
    src={monsters[quest.type]}
    alt="monster"
  />
)}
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
  );}