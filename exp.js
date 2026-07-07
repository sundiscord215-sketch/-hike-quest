// exp.js
// สูตรคำนวณ EXP จากระยะทาง และระบบเลเวลแบบ exponential
// ตัวเลขทั้งหมดในนี้ปรับได้ทีหลัง ตอนนี้เป็นค่าเริ่มต้นตามสเปค

const BASE_EXP_PER_KM = 100;   // 1 กม. = 100 EXP
const LEVEL_EXP_BASE = 200;    // EXP ที่ต้องใช้เพื่อขึ้นเลเวล 1 -> 2
const LEVEL_EXP_GROWTH = 1.5;  // อัตราเพิ่มของ EXP ที่ต้องใช้ต่อเลเวล

const ExpSystem = {
  // ระยะทางเป็นกิโลเมตร -> EXP ที่ได้ (นับแยกทุกรายการ ไม่ group รวมวัน)
  calcExpFromDistance(distanceKm) {
    return Math.round(distanceKm * BASE_EXP_PER_KM);
  },

  // EXP ที่ต้องใช้เพื่อขึ้นจากเลเวล N ไป N+1
  expRequiredForLevel(level) {
    return Math.round(LEVEL_EXP_BASE * Math.pow(LEVEL_EXP_GROWTH, level - 1));
  },

  // เพิ่ม EXP ให้ตัวละคร พร้อมเช็คเลเวลอัพ (รองรับกรณี EXP เยอะจนอัพหลายเลเวลรวดเดียว)
  addExp(character, expGained) {
    character.exp += expGained;
    const leveledUpTimes = [];

    while (character.exp >= this.expRequiredForLevel(character.level)) {
      character.exp -= this.expRequiredForLevel(character.level);
      character.level += 1;
      leveledUpTimes.push(character.level);
    }

    // leveledUpTimes ไว้ให้ main.js เอาไปเปิดกล่องสุ่ม 1 ใบต่อ 1 เลเวลที่อัพ
    return { character, leveledUpTimes };
  }
};
