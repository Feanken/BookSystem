export const DUNGEONS = [
  {
    id: "forest",
    name: "Beginner Forest",
    level: 1,
    description: "Dungeon awal untuk farming EXP dan Coin.",
    monsters: [
      { id: "slime", name: "Green Slime", emoji: "🟢", hp: 70, minDamage: 6, maxDamage: 12, heavyDamage: 18, expReward: 12, coinReward: 8 },
      { id: "rat", name: "Wild Rat", emoji: "🐀", hp: 85, minDamage: 8, maxDamage: 14, heavyDamage: 20, expReward: 15, coinReward: 10 },
      { id: "forest_goblin", name: "Forest Goblin", emoji: "👺", hp: 100, minDamage: 10, maxDamage: 16, heavyDamage: 24, expReward: 20, coinReward: 14 }
    ]
  },
  {
    id: "cave",
    name: "Crystal Cave",
    level: 3,
    description: "Monster mulai lebih kuat. Cocok setelah punya weapon pertama.",
    monsters: [
      { id: "bat", name: "Cave Bat", emoji: "🦇", hp: 105, minDamage: 12, maxDamage: 20, heavyDamage: 30, expReward: 28, coinReward: 22 },
      { id: "golem", name: "Stone Golem", emoji: "🗿", hp: 160, minDamage: 13, maxDamage: 22, heavyDamage: 32, expReward: 35, coinReward: 28 },
      { id: "shaman", name: "Goblin Shaman", emoji: "🧙‍♂️", hp: 130, minDamage: 16, maxDamage: 26, heavyDamage: 38, expReward: 42, coinReward: 34 }
    ]
  },
  {
    id: "ruins",
    name: "Dark Ruins",
    level: 5,
    description: "Dungeon menengah. Butuh Endurance dan Luck yang cukup.",
    monsters: [
      { id: "skeleton", name: "Skeleton Warrior", emoji: "💀", hp: 150, minDamage: 18, maxDamage: 28, heavyDamage: 42, expReward: 50, coinReward: 44 },
      { id: "wolf", name: "Shadow Wolf", emoji: "🐺", hp: 170, minDamage: 21, maxDamage: 32, heavyDamage: 48, expReward: 62, coinReward: 55 },
      { id: "dark_knight", name: "Dark Knight", emoji: "🛡️", hp: 230, minDamage: 22, maxDamage: 36, heavyDamage: 54, expReward: 78, coinReward: 70 }
    ]
  },
  {
    id: "nest",
    name: "Dragon Nest",
    level: 8,
    description: "Dungeon sulit. Disarankan punya senjata kuat dan stats tinggi.",
    monsters: [
      { id: "imp", name: "Flame Imp", emoji: "🔥", hp: 190, minDamage: 25, maxDamage: 38, heavyDamage: 58, expReward: 90, coinReward: 85 },
      { id: "wyvern", name: "Young Wyvern", emoji: "🦖", hp: 260, minDamage: 28, maxDamage: 44, heavyDamage: 66, expReward: 120, coinReward: 115 },
      { id: "baby_dragon", name: "Baby Dragon", emoji: "🐉", hp: 330, minDamage: 32, maxDamage: 52, heavyDamage: 78, expReward: 160, coinReward: 150 }
    ]
  }
];

export const WEAPONS = [
  { id: "training_sword", name: "Training Sword", cost: 0, attackBonus: 0, magicBonus: 0, critBonus: 0, description: "Senjata awal. Tidak memberi bonus." },
  { id: "iron_sword", name: "Iron Sword", cost: 60, attackBonus: 8, magicBonus: 0, critBonus: 2, description: "+8 damage dan +2% crit." },
  { id: "mage_blade", name: "Mage Blade", cost: 130, attackBonus: 5, magicBonus: 10, critBonus: 4, description: "+5 damage, +10 skill/heal power, +4% crit." },
  { id: "lucky_dagger", name: "Lucky Dagger", cost: 180, attackBonus: 10, magicBonus: 4, critBonus: 12, description: "+10 damage, +4 magic, +12% crit." },
  { id: "dragon_slayer", name: "Dragon Slayer", cost: 360, attackBonus: 28, magicBonus: 12, critBonus: 8, description: "Senjata kuat untuk dungeon akhir." }
];

export const DEFAULT_STATS = {
  strength: 1,
  mana: 1,
  endurance: 1,
  luck: 1
};
