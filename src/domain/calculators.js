export function calculateMaxHp(stats) {
  return 90 + stats.endurance * 15;
}

export function calculateMaxMp(stats) {
  return 25 + stats.mana * 8;
}

export function getExpCost(statValue) {
  return 10 + statValue * 8;
}

export function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getPercent(value, max) {
  return Math.max(0, Math.min(100, (value / max) * 100));
}

export function getCritChance(stats, weapon) {
  return Math.min(75, 5 + stats.luck * 4 + weapon.critBonus);
}

export function rollCrit(stats, weapon) {
  return Math.random() * 100 < getCritChance(stats, weapon);
}

export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
