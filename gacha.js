// gacha.js
// กล่องสุ่มคอสเมติค แบ่งตามเรทาริตี้ (ธรรมดา / หายาก / เอปิค)
// item pool ตอนนี้เป็น placeholder — เติม asset id จริงหลังเลือก sprite แล้ว

const RARITY_WEIGHTS = {
  common: 70,
  rare: 25,
  epic: 5
};

const ITEM_POOL = {
  common: ["outfit_basic_01", "hat_basic_01"],
  rare: ["outfit_rare_01"],
  epic: ["outfit_epic_01"]
};

const Gacha = {
  rollRarity() {
    const total = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0);
    let roll = Math.random() * total;

    for (const [rarity, weight] of Object.entries(RARITY_WEIGHTS)) {
      if (roll < weight) return rarity;
      roll -= weight;
    }
    return "common"; // fallback กันพลาดจาก floating point
  },

  open() {
    const rarity = this.rollRarity();
    const pool = ITEM_POOL[rarity];
    const item = pool[Math.floor(Math.random() * pool.length)];
    return { rarity, item };
  }
};
