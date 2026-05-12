import { createEnemy, findDungeon, normalizeLoadedPlayer } from "./factories";

export const STORAGE_KEY = "mini-rpg-turn-based-save-v1";

export const browserSaveRepository = {
  save(saveData) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
  },

  load() {
    const rawSave = window.localStorage.getItem(STORAGE_KEY);
    return rawSave ? JSON.parse(rawSave) : null;
  }
};

export function buildSaveData({ selectedDungeonId, selectedMonsterId, player }) {
  return {
    version: 1,
    savedAt: new Date().toISOString(),
    selectedDungeonId,
    selectedMonsterId,
    player
  };
}

export function parseSaveData(saveData) {
  if (!saveData || saveData.version !== 1 || !saveData.player) {
    return null;
  }

  const safeDungeon = findDungeon(saveData.selectedDungeonId);
  const safeMonster = safeDungeon.monsters.find((item) => item.id === saveData.selectedMonsterId) || safeDungeon.monsters[0];

  return {
    selectedDungeonId: safeDungeon.id,
    selectedMonsterId: safeMonster.id,
    player: normalizeLoadedPlayer(saveData.player),
    enemy: createEnemy(safeDungeon.id, safeMonster.id),
    dungeonName: safeDungeon.name,
    monsterName: safeMonster.name
  };
}
