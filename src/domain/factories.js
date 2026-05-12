import { DEFAULT_STATS, DUNGEONS, WEAPONS } from "../data/gameData";
import { calculateMaxHp, calculateMaxMp } from "./calculators";

export function findDungeon(dungeonId) {
  return DUNGEONS.find((item) => item.id === dungeonId) || DUNGEONS[0];
}

export function findWeapon(weaponId) {
  return WEAPONS.find((item) => item.id === weaponId) || WEAPONS[0];
}

export function createPlayer(statsOverride) {
  const baseStats = statsOverride || DEFAULT_STATS;

  return {
    name: "Hero",
    exp: 0,
    coins: 0,
    stats: baseStats,
    hp: calculateMaxHp(baseStats),
    maxHp: calculateMaxHp(baseStats),
    mp: calculateMaxMp(baseStats),
    maxMp: calculateMaxMp(baseStats),
    guard: false,
    ownedWeapons: ["training_sword"],
    equippedWeaponId: "training_sword"
  };
}

export function createEnemy(dungeonId = "forest", monsterId) {
  const dungeon = findDungeon(dungeonId);
  const monster = dungeon.monsters.find((item) => item.id === monsterId) || dungeon.monsters[0];

  return {
    ...monster,
    dungeonId: dungeon.id,
    dungeonName: dungeon.name,
    dungeonLevel: dungeon.level,
    maxHp: monster.hp,
    hp: monster.hp
  };
}

export function normalizeLoadedPlayer(loadedPlayer) {
  const stats = {
    strength: Number(loadedPlayer.stats?.strength) || 1,
    mana: Number(loadedPlayer.stats?.mana) || 1,
    endurance: Number(loadedPlayer.stats?.endurance) || 1,
    luck: Number(loadedPlayer.stats?.luck) || 1
  };
  const maxHp = calculateMaxHp(stats);
  const maxMp = calculateMaxMp(stats);
  const ownedWeapons = Array.isArray(loadedPlayer.ownedWeapons)
    ? loadedPlayer.ownedWeapons.filter((id) => WEAPONS.some((weapon) => weapon.id === id))
    : ["training_sword"];
  const safeOwnedWeapons = ownedWeapons.includes("training_sword")
    ? ownedWeapons
    : ["training_sword", ...ownedWeapons];
  const equippedWeaponId = safeOwnedWeapons.includes(loadedPlayer.equippedWeaponId)
    ? loadedPlayer.equippedWeaponId
    : "training_sword";

  return {
    name: "Hero",
    exp: Math.max(0, Number(loadedPlayer.exp) || 0),
    coins: Math.max(0, Number(loadedPlayer.coins) || 0),
    stats,
    maxHp,
    maxMp,
    hp: Math.max(1, Math.min(maxHp, Number(loadedPlayer.hp) || maxHp)),
    mp: Math.max(0, Math.min(maxMp, Number(loadedPlayer.mp) || maxMp)),
    guard: false,
    ownedWeapons: safeOwnedWeapons,
    equippedWeaponId
  };
}
