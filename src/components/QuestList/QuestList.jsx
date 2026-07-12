import { useState } from "react";
import QuestCard from "../QuestCard/QuestCard";
import "./QuestList.Style.css";

function QuestList({
  quests,
  onToggleComplete,
  onDeleteQuest,
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredQuests = quests.filter((quest) => {
    const matchesSearch = quest.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ? true : quest.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <section className="quest-board">
      <div className="board-header">
        <span className="board-icon">📜</span>
        <h2>Quest Board</h2>
        <span className="board-icon">⚔️</span>
      </div>

      <div className="quest-controls">
        <input
          type="text"
          placeholder="🔍 Search quest..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Quests</option>
          <option value="epic">Epic</option>
          <option value="side-quest">Side Quest</option>
          <option value="daily">Daily</option>
        </select>
      </div>

      <div className="quest-list">
        {filteredQuests.length === 0 ? (
          <div className="empty-message">
            <div className="empty-icon">🏕️</div>

            <h3>No Matching Quests</h3>

            <p>
              Try another search
              <br />
              or choose another category.
            </p>
          </div>
        ) : (
          filteredQuests.map((quest) => (
            <QuestCard
              key={quest.id}
              quest={quest}
              onToggleComplete={onToggleComplete}
              onDeleteQuest={onDeleteQuest}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default QuestList;