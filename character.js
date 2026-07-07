// character.js
// โมเดลตัวละคร: เก็บชิ้นส่วนแยก layer (ฐาน / ผม / เสื้อผ้า) เพื่อรองรับระบบแต่งตัว
// asset id ที่ใช้ตอนนี้เป็นค่า placeholder — ต้องแทนที่ด้วย id จริงหลังเลือก sprite sheet
// (แหล่งที่แนะนำไว้: Kenney.nl, itch.io, OpenGameArt.org — ต้องเป็นแบบแยกชิ้นส่วนได้)

const CHARACTER_KEY = "character_data";

const DEFAULT_CHARACTER = {
  base: "base_01",
  hair: "hair_01",
  outfit: "outfit_default",
  level: 1,
  exp: 0
};

const Character = {
  load() {
    return Storage.get(CHARACTER_KEY, DEFAULT_CHARACTER);
  },

  save(character) {
    Storage.set(CHARACTER_KEY, character);
  },

  // เปลี่ยนชิ้นส่วนใดชิ้นส่วนหนึ่ง เช่น Character.equip('outfit', 'outfit_rare_03')
  equip(slot, assetId) {
    const character = this.load();
    if (!(slot in character) || typeof character[slot] !== "string") {
      console.warn(`Character.equip: ไม่รู้จัก slot "${slot}"`);
      return character;
    }
    character[slot] = assetId;
    this.save(character);
    return character;
  },

  // TODO: ต่อ asset จริงและวาดลง <canvas> หรือซ้อน <img> เป็น layer เมื่อเลือก sprite แล้ว
  render(character) {
    console.log("TODO: วาดตัวละครจาก layer", character);
  }
};
