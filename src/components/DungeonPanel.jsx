export default function DungeonPanel({ dungeons, currentDungeon, selectedMonsterId, chooseDungeon, chooseMonster, disabled }) {
  return (
    <section className="panel panel-stack">
      <div>
        <h2>Pilih Dungeon</h2>
        <div className="dungeon-grid">
          {dungeons.map((dungeon) => (
            <button
              key={dungeon.id}
              type="button"
              disabled={disabled}
              onClick={() => chooseDungeon(dungeon.id)}
              className={`choice-card ${currentDungeon.id === dungeon.id ? "selected" : ""}`}
            >
              <div className="choice-title">{dungeon.name}</div>
              <div className="choice-meta">Recommended Level {dungeon.level}</div>
              <div className="choice-description">{dungeon.description}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2>Monster di {currentDungeon.name}</h2>
        <div className="monster-grid">
          {currentDungeon.monsters.map((monster) => (
            <button
              key={monster.id}
              type="button"
              disabled={disabled}
              onClick={() => chooseMonster(monster.id)}
              className={`choice-card ${selectedMonsterId === monster.id ? "selected" : ""}`}
            >
              <div className="monster-emoji">{monster.emoji}</div>
              <div className="choice-title">{monster.name}</div>
              <div className="choice-meta">HP {monster.hp}</div>
              <div className="choice-meta">
                Reward {monster.expReward} EXP + {monster.coinReward} Coin
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
