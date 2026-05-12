import StatusBar from "./StatusBar";

export default function CharacterCard({ title, role, emoji, hp, maxHp, mp, maxMp, guard, hpPercent, mpPercent, extraInfo }) {
  return (
    <article className="panel character-card">
      <div className="card-title-row">
        <h2>{title}</h2>
        <span>{role}</span>
      </div>

      <div className="character-emoji">{emoji}</div>

      <StatusBar label="HP" value={hp} max={maxHp} percent={hpPercent} />

      {typeof mp === "number" && <StatusBar label="MP" value={mp} max={maxMp} percent={mpPercent} />}

      {guard && <p className="guard-text">Guard aktif.</p>}
      {extraInfo && <p className="muted-text">{extraInfo}</p>}
    </article>
  );
}
