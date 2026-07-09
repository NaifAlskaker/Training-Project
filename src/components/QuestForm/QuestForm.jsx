import { useState } from "react";
import "./QuestForm.css";

export default function QuestForm({ onAddQuest }) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("daily");

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "") {
      return;
    }

    onAddQuest(title, type);
    setTitle("");
    setType("daily");
  }

  return (
    <form className="quest-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="New quest title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="daily">Daily</option>
        <option value="side-quest">Side quest</option>
        <option value="epic">Epic</option>
      </select>

      <button type="submit">Add quest</button>
    </form>
  );
}