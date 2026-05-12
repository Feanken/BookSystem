import { randomNumber, rollCrit } from "./calculators";

export const combatStrategies = {
  attack({ player, enemy, weapon }) {
    const baseDamage = randomNumber(10, 16) + player.stats.strength * 4 + weapon.attackBonus;
    const isCrit = rollCrit(player.stats, weapon);
    const damage = isCrit ? Math.floor(baseDamage * 1.8) : baseDamage;

    return {
      player: {
        ...player,
        mp: Math.min(player.maxMp, player.mp + 5),
        guard: false
      },
      enemy: {
        ...enemy,
        hp: Math.max(0, enemy.hp - damage)
      },
      message: isCrit
        ? `CRITICAL! ${weapon.name} memberi ${damage} damage. MP +5.`
        : `Hero menyerang dengan ${weapon.name} dan memberi ${damage} damage. MP +5.`
    };
  },

  skill({ player, enemy, weapon }) {
    const baseDamage = randomNumber(20, 30) + player.stats.strength * 5 + player.stats.mana * 3 + weapon.attackBonus + weapon.magicBonus;
    const isCrit = rollCrit(player.stats, weapon);
    const damage = isCrit ? Math.floor(baseDamage * 1.8) : baseDamage;

    return {
      player: {
        ...player,
        mp: player.mp - 10,
        guard: false
      },
      enemy: {
        ...enemy,
        hp: Math.max(0, enemy.hp - damage)
      },
      message: isCrit
        ? `CRITICAL FIRE SLASH! ${enemy.name} terkena ${damage} damage. MP -10.`
        : `Hero memakai Fire Slash! ${enemy.name} terkena ${damage} damage. MP -10.`
    };
  },

  heal({ player, enemy, weapon }) {
    const healAmount = randomNumber(16, 24) + player.stats.mana * 4 + weapon.magicBonus;

    return {
      player: {
        ...player,
        hp: Math.min(player.maxHp, player.hp + healAmount),
        mp: player.mp - 8,
        guard: false
      },
      enemy,
      message: `Hero melakukan Heal dan memulihkan ${healAmount} HP. MP -8.`
    };
  },

  guard({ player, enemy }) {
    return {
      player: {
        ...player,
        guard: true,
        mp: Math.min(player.maxMp, player.mp + 3 + player.stats.mana)
      },
      enemy,
      message: "Hero menggunakan Guard. Damage musuh berikutnya berkurang. MP bertambah."
    };
  }
};

export function resolveEnemyAction(currentPlayer, currentEnemy) {
  const isHeavyAttack = Math.random() < 0.25;
  let damage = isHeavyAttack
    ? currentEnemy.heavyDamage
    : randomNumber(currentEnemy.minDamage, currentEnemy.maxDamage);
  let actionText = isHeavyAttack
    ? `${currentEnemy.name} memakai Heavy Attack`
    : `${currentEnemy.name} menyerang`;

  if (currentPlayer.guard) {
    damage = Math.floor(damage / 2);
    actionText += " tetapi Guard Hero mengurangi damage";
  }

  return {
    player: {
      ...currentPlayer,
      hp: Math.max(0, currentPlayer.hp - damage),
      guard: false
    },
    enemy: currentEnemy,
    message: `${actionText}. Hero terkena ${damage} damage.`
  };
}
