const STATS = [
  { key: "strength", name: "Strength", desc: "Menaikkan damage Attack dan Skill." },
  { key: "mana", name: "Mana", desc: "Menaikkan Max MP, Heal, dan recovery MP dari Guard." },
  { key: "endurance", name: "Endurance", desc: "Menaikkan Max HP." },
  { key: "luck", name: "Luck", desc: "Menaikkan peluang Critical Attack." }
];

export default function StatsPanel({ player, upgradeStat, getExpCost, critChance }) {
  return (
    <section className="panel">
      <div className="panel-header stats-header">
        <div>
          <h2>Stats & Resource</h2>
          <p>
            EXP: {player.exp} • Coin: {player.coins}
          </p>
        </div>
        <div className="badge">Crit: {critChance}%</div>
      </div>

      <div className="stats-list">
        {STATS.map((stat) => {
          const value = player.stats[stat.key];
          const cost = getExpCost(value);
          const canUpgrade = player.exp >= cost;

          return (
            <div key={stat.key} className="stat-card">
              <div>
                <div className="button-title">
                  {stat.name}: {value}
                </div>
                <p>{stat.desc}</p>
              </div>
              <button type="button" onClick={() => upgradeStat(stat.key)} disabled={!canUpgrade} className="primary-button small-button">
                +1 ({cost} EXP)
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
