import ActionButton from "./ActionButton";

export default function BattlePanel({
  gameOver,
  turn,
  message,
  resetBattle,
  resetAllProgress,
  isPlayerTurn,
  executePlayerAction,
  player,
  currentWeapon,
  critChance
}) {
  return (
    <section className="panel">
      <div className="panel-header battle-header">
        <div>
          <h2>{gameOver ? "Battle Selesai" : turn === "player" ? "Giliran Hero" : "Giliran Musuh"}</h2>
          <p>{message}</p>
        </div>

        <div className="button-row">
          <button type="button" onClick={resetBattle} className="secondary-button">
            Reset Battle
          </button>
          <button type="button" onClick={resetAllProgress} className="danger-button">
            Reset All
          </button>
        </div>
      </div>

      <div className="action-grid">
        <ActionButton
          disabled={!isPlayerTurn}
          onClick={() => executePlayerAction("attack")}
          title="Attack"
          desc={`${currentWeapon.name}. Crit ${critChance}%`}
        />
        <ActionButton
          disabled={!isPlayerTurn || player.mp < 10}
          onClick={() => executePlayerAction("skill")}
          title="Skill"
          desc="Fire Slash. Butuh 10 MP."
        />
        <ActionButton
          disabled={!isPlayerTurn || player.mp < 8}
          onClick={() => executePlayerAction("heal")}
          title="Heal"
          desc="Heal naik dari Mana dan weapon magic."
        />
        <ActionButton
          disabled={!isPlayerTurn}
          onClick={() => executePlayerAction("guard")}
          title="Guard"
          desc="Kurangi damage dan pulihkan MP."
        />
      </div>
    </section>
  );
}
