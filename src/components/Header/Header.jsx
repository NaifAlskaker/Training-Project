import "./Header.css";

export default function Header({ totalXp }) {
  return (
    <header className="header">
      <h1>Quest Board</h1>
      <div className="xp-counter">{totalXp} XP earned</div>
    </header>
  );
}