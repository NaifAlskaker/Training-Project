import "./QuestList.css";
import QuestCard from "../QuestCard/QuestCard";

export default function QuestList({ quests, onToggleComplete, onDeleteQuest }) {
  return (
    <div className="quest-list">
      {quests.map((quest) => (
        <QuestCard
          key={quest.id}
          quest={quest}
          onToggleComplete={onToggleComplete}
          onDeleteQuest={onDeleteQuest}
        />
      ))}
    </div>
  );
}