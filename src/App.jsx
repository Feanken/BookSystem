import { useMemo, useState } from "react";
import BattlePanel from "./components/BattlePanel";
import CharacterCard from "./components/CharacterCard";
import DungeonPanel from "./components/DungeonPanel";
import SavePanel from "./components/SavePanel";
import ShopPanel from "./components/ShopPanel";
import StatsPanel from "./components/StatsPanel";
import { DUNGEONS, WEAPONS } from "./data/gameData";
import { capitalize, calculateMaxHp, calculateMaxMp, getCritChance, getExpCost, getPercent } from "./domain/calculators";
import { combatStrategies, resolveEnemyAction } from "./domain/combatStrategies";
import { createEnemy, createPlayer, findDungeon, findWeapon } from "./domain/factories";
import { browserSaveRepository, buildSaveData, parseSaveData } from "./domain/saveRepository";

export default function App() {
  const [selectedDungeonId, setSelectedDungeonId] = useState("forest");
  const [selectedMonsterId, setSelectedMonsterId] = useState("slime");
  const [player, setPlayer] = useState(createPlayer());
  const [enemy, setEnemy] = useState(createEnemy("forest", "slime"));
  const [turn, setTurn] = useState("player");
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("Pilih monster, farm Coin dan EXP, lalu upgrade Hero.");
  const [logs, setLogs] = useState(["Game dimulai. Pilih aksi untuk bertarung."]);

  const currentDungeon = useMemo(() => findDungeon(selectedDungeonId), [selectedDungeonId]);
  const currentWeapon = useMemo(() => findWeapon(player.equippedWeaponId), [player.equippedWeaponId]);
  const critChance = useMemo(() => getCritChance(player.stats, currentWeapon), [currentWeapon, player.stats]);
  const isPlayerTurn = turn === "player" && !gameOver;

  function addLog(text) {
    setMessage(text);
    setLogs((oldLogs) => [text, ...oldLogs].slice(0, 10));
  }

  function finishIfNeeded(nextPlayerHp, nextEnemyHp, currentEnemy, currentPlayer) {
    if (nextEnemyHp <= 0) {
      const gainedExp = currentEnemy.expReward;
      const gainedCoins = currentEnemy.coinReward;
      const nextPlayer = {
        ...currentPlayer,
        exp: currentPlayer.exp + gainedExp,
        coins: currentPlayer.coins + gainedCoins,
        guard: false
      };

      setPlayer(nextPlayer);
      setGameOver(true);
      setTurn("end");
      addLog(`Menang! Mendapat ${gainedExp} EXP dan ${gainedCoins} Coin dari ${currentEnemy.name}.`);
      return true;
    }

    if (nextPlayerHp <= 0) {
      setGameOver(true);
      setTurn("end");
      addLog("Hero kalah! Upgrade stats, beli senjata, atau pilih dungeon lebih mudah.");
      return true;
    }

    return false;
  }

  function runEnemyTurn(currentPlayer, currentEnemy) {
    setTurn("enemy");

    window.setTimeout(() => {
      const result = resolveEnemyAction(currentPlayer, currentEnemy);

      setPlayer(result.player);
      addLog(result.message);

      if (!finishIfNeeded(result.player.hp, result.enemy.hp, result.enemy, result.player)) {
        setTurn("player");
        window.setTimeout(() => {
          addLog("Giliran Hero. Pilih aksi berikutnya.");
        }, 250);
      }
    }, 550);
  }

  function executePlayerAction(actionName) {
    if (turn !== "player" || gameOver) return;
    if (actionName === "skill" && player.mp < 10) return;
    if (actionName === "heal" && player.mp < 8) return;

    const action = combatStrategies[actionName];
    const result = action({ player, enemy, weapon: currentWeapon });

    setEnemy(result.enemy);
    setPlayer(result.player);
    addLog(result.message);

    if (!finishIfNeeded(result.player.hp, result.enemy.hp, result.enemy, result.player)) {
      runEnemyTurn(result.player, result.enemy);
    }
  }

  function chooseDungeon(dungeonId) {
    if (turn === "enemy") return;

    const dungeon = findDungeon(dungeonId);
    const firstMonster = dungeon.monsters[0];
    const freshEnemy = createEnemy(dungeon.id, firstMonster.id);
    const healedPlayer = restorePlayerVitals(player);

    setSelectedDungeonId(dungeon.id);
    setSelectedMonsterId(firstMonster.id);
    setEnemy(freshEnemy);
    setPlayer(healedPlayer);
    setTurn("player");
    setGameOver(false);
    setLogs([`Dungeon dipilih: ${dungeon.name}.`, `Monster pertama: ${firstMonster.name}.`]);
    setMessage(`Masuk ke ${dungeon.name}. Level dungeon: ${dungeon.level}.`);
  }

  function chooseMonster(monsterId) {
    if (turn === "enemy") return;

    const selectedEnemy = createEnemy(selectedDungeonId, monsterId);
    const healedPlayer = restorePlayerVitals(player);

    setSelectedMonsterId(monsterId);
    setEnemy(selectedEnemy);
    setPlayer(healedPlayer);
    setTurn("player");
    setGameOver(false);
    setMessage(`Monster dipilih: ${selectedEnemy.name}. Battle baru dimulai.`);
    setLogs([`Monster dipilih: ${selectedEnemy.name}.`, "HP dan MP Hero dipulihkan."]);
  }

  function upgradeStat(statName) {
    if (turn === "enemy") return;

    const currentValue = player.stats[statName];
    const cost = getExpCost(currentValue);

    if (player.exp < cost) {
      addLog(`EXP tidak cukup. Butuh ${cost} EXP untuk menaikkan ${statName}.`);
      return;
    }

    const nextStats = {
      ...player.stats,
      [statName]: currentValue + 1
    };
    const nextMaxHp = calculateMaxHp(nextStats);
    const nextMaxMp = calculateMaxMp(nextStats);
    const nextPlayer = {
      ...player,
      exp: player.exp - cost,
      stats: nextStats,
      maxHp: nextMaxHp,
      maxMp: nextMaxMp,
      hp: statName === "endurance" ? nextMaxHp : Math.min(player.hp, nextMaxHp),
      mp: statName === "mana" ? nextMaxMp : Math.min(player.mp, nextMaxMp)
    };

    setPlayer(nextPlayer);
    addLog(`${capitalize(statName)} naik ke level ${currentValue + 1}. EXP -${cost}.`);
  }

  function buyWeapon(weaponId) {
    if (turn === "enemy") return;

    const weapon = WEAPONS.find((item) => item.id === weaponId);
    if (!weapon) return;

    if (player.ownedWeapons.includes(weapon.id)) {
      equipWeapon(weapon.id);
      return;
    }

    if (player.coins < weapon.cost) {
      addLog(`Coin tidak cukup untuk membeli ${weapon.name}. Butuh ${weapon.cost} Coin.`);
      return;
    }

    const nextPlayer = {
      ...player,
      coins: player.coins - weapon.cost,
      ownedWeapons: [...player.ownedWeapons, weapon.id],
      equippedWeaponId: weapon.id
    };

    setPlayer(nextPlayer);
    addLog(`Membeli dan memakai ${weapon.name}. Coin -${weapon.cost}.`);
  }

  function equipWeapon(weaponId) {
    if (turn === "enemy") return;
    const weapon = WEAPONS.find((item) => item.id === weaponId);
    if (!weapon || !player.ownedWeapons.includes(weaponId)) return;

    setPlayer({
      ...player,
      equippedWeaponId: weaponId
    });
    addLog(`${weapon.name} sekarang dipakai.`);
  }

  function resetBattle() {
    const freshEnemy = createEnemy(selectedDungeonId, selectedMonsterId);
    const resetPlayer = restorePlayerVitals(player);

    setPlayer(resetPlayer);
    setEnemy(freshEnemy);
    setTurn("player");
    setGameOver(false);
    setMessage("Battle di-reset. HP dan MP Hero dipulihkan.");
    setLogs(["Battle di-reset.", `Musuh: ${freshEnemy.name}`]);
  }

  function resetAllProgress() {
    const newPlayer = createPlayer();
    const newEnemy = createEnemy("forest", "slime");

    setSelectedDungeonId("forest");
    setSelectedMonsterId("slime");
    setPlayer(newPlayer);
    setEnemy(newEnemy);
    setTurn("player");
    setGameOver(false);
    setMessage("Progress di-reset total. Mulai dari awal lagi.");
    setLogs(["Progress di-reset total.", "Pertarungan dimulai! Giliran Hero."]);
  }

  function saveToBrowser() {
    const saveData = buildSaveData({ selectedDungeonId, selectedMonsterId, player });
    browserSaveRepository.save(saveData);
    addLog("Progress tersimpan ke browser save slot.");
  }

  function loadFromBrowser() {
    const saveData = readBrowserSave();

    if (!saveData) {
      addLog("Tidak ada save slot di browser.");
      return;
    }

    applySaveData(saveData, "Save browser rusak atau tidak valid.");
  }

  function downloadSaveFile() {
    const saveData = buildSaveData({ selectedDungeonId, selectedMonsterId, player });
    const saveText = JSON.stringify(saveData, null, 2);
    const blob = new Blob([saveText], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "mini-rpg-save.json";
    link.click();
    URL.revokeObjectURL(url);
    addLog("Save file JSON dibuat dan di-download.");
  }

  function loadSaveFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const saveData = parseJsonSafely(String(reader.result));
      if (!saveData) {
        addLog("File save tidak valid atau rusak.");
        return;
      }

      applySaveData(saveData, "File save tidak valid atau rusak.");
    };
    reader.readAsText(file);
    event.target.value = "";
  }

  function readBrowserSave() {
    try {
      return browserSaveRepository.load();
    } catch {
      return null;
    }
  }

  function parseJsonSafely(jsonText) {
    try {
      return JSON.parse(jsonText);
    } catch {
      return null;
    }
  }

  function applySaveData(saveData, invalidMessage = "Format save tidak cocok dengan versi game ini.") {
    const parsedSaveData = parseSaveData(saveData);

    if (!parsedSaveData) {
      addLog(invalidMessage);
      return;
    }

    setSelectedDungeonId(parsedSaveData.selectedDungeonId);
    setSelectedMonsterId(parsedSaveData.selectedMonsterId);
    setPlayer(parsedSaveData.player);
    setEnemy(parsedSaveData.enemy);
    setTurn("player");
    setGameOver(false);
    setMessage("Save berhasil dimuat. Battle dimulai ulang dari monster yang tersimpan.");
    setLogs(["Save berhasil dimuat.", `Dungeon: ${parsedSaveData.dungeonName}.`, `Monster: ${parsedSaveData.monsterName}.`]);
  }

  function restorePlayerVitals(currentPlayer) {
    return {
      ...currentPlayer,
      hp: currentPlayer.maxHp,
      mp: currentPlayer.maxMp,
      guard: false
    };
  }

  return (
    <div className="app-shell">
      <div className="layout-grid">
        <main className="main-stack">
          <header className="hero-header">
            <h1>Mini RPG Turn-Based Battle</h1>
            <p>Dungeon, monster, EXP, Coin, shop senjata, critical hit, dan save/load progress.</p>
          </header>

          <SavePanel
            saveToBrowser={saveToBrowser}
            loadFromBrowser={loadFromBrowser}
            downloadSaveFile={downloadSaveFile}
            loadSaveFile={loadSaveFile}
            disabled={turn === "enemy"}
          />

          <DungeonPanel
            dungeons={DUNGEONS}
            currentDungeon={currentDungeon}
            selectedMonsterId={selectedMonsterId}
            chooseDungeon={chooseDungeon}
            chooseMonster={chooseMonster}
            disabled={turn === "enemy"}
          />

          <section className="character-grid">
            <CharacterCard
              title={player.name}
              role="Player"
              emoji="🧑‍🚀"
              hp={player.hp}
              maxHp={player.maxHp}
              mp={player.mp}
              maxMp={player.maxMp}
              guard={player.guard}
              hpPercent={getPercent(player.hp, player.maxHp)}
              mpPercent={getPercent(player.mp, player.maxMp)}
              extraInfo={`Weapon: ${currentWeapon.name}`}
            />

            <CharacterCard
              title={enemy.name}
              role={`Enemy • ${enemy.dungeonName}`}
              emoji={enemy.emoji}
              hp={enemy.hp}
              maxHp={enemy.maxHp}
              hpPercent={getPercent(enemy.hp, enemy.maxHp)}
              extraInfo={`Reward: ${enemy.expReward} EXP + ${enemy.coinReward} Coin`}
            />
          </section>

          <section className="two-column-grid">
            <BattlePanel
              gameOver={gameOver}
              turn={turn}
              message={message}
              resetBattle={resetBattle}
              resetAllProgress={resetAllProgress}
              isPlayerTurn={isPlayerTurn}
              executePlayerAction={executePlayerAction}
              player={player}
              currentWeapon={currentWeapon}
              critChance={critChance}
            />

            <StatsPanel player={player} upgradeStat={upgradeStat} getExpCost={getExpCost} critChance={critChance} />
          </section>

          <ShopPanel
            weapons={WEAPONS}
            player={player}
            currentWeapon={currentWeapon}
            buyWeapon={buyWeapon}
            equipWeapon={equipWeapon}
            disabled={turn === "enemy"}
          />
        </main>

        <aside className="panel battle-log">
          <h2>Battle Log</h2>
          <div className="log-stack">
            {logs.map((log, index) => (
              <div key={`${log}-${index}`} className="log-item">
                {log}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
