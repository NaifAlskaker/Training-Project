import { useState } from "react";
import "./QuestForm.Style.css";

function QuestForm({ addQuest }) {

  const [category, setCategory] = useState("Daily");
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const categoryPoints = {
    Daily: 10,
    "Side Quest": 20,
    "epic": 50,
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 

    if (title.trim() === "") {
      setError(" Please enter a quest name.");
      return;
    }
    if (!/^[A-Za-z\u0600-\u06FF\s]+$/.test(title)) {
      setError("Quest name can only contain letters.");
      return;
      
}




const newQuest = {
  id: Date.now(),
  title,
  type: category.toLowerCase().replace(" ", "-"),
  xp: categoryPoints[category],
  completed: false,
};

    addQuest(newQuest);

    setTitle("");
    setCategory("Daily");
    setError("");
  };

  return (
   <div className="quest-container">
    <form className="chest" onSubmit={handleSubmit}>
      <div className="chest-lid">
        <h2>CREATE A QUEST</h2>
        </div>
      <div className="chest-body">
        <label style={{ fontSize: '20px' }}>🗡️Quest Title</label>
        <input
          type="text"
          placeholder="Ex: Finish React Project..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
        />
        {error && <p className="error">{error}</p>}
        <label style={{ fontSize: '20px' }}>⚔️Quest Category</label>
        <div className="quest-types">
          <button type="button" className={category === "Daily" ? "active" : ""} onClick={() => setCategory("Daily")}>
            Daily
            <span>+10 XP</span>
          </button>
          <button type="button" className={category === "Side Quest" ? "active" : ""} onClick={() => setCategory("Side Quest")}>
            Side Quest
            <span>+20 XP</span>
          </button>
          <button type="button" className={category === "Epic" ? "active" : ""} onClick={() => setCategory("Epic")}>
            Epic
            <span>+50 XP</span>
          </button>
        </div>
        <button type="submit" className="create-btn">Create Quest</button>
      </div>
    </form>
   </div>
  );
}

export default QuestForm;