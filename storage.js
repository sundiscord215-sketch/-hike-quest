// storage.js
// เลเยอร์กลางสำหรับเก็บข้อมูล — ตอนนี้ใช้ localStorage (เฟส MVP)
// ตอนย้ายไป Firebase (เฟสฟีเจอร์โซเชียล) ให้เขียน implementation ข้างในฟังก์ชันพวกนี้ใหม่
// โค้ดส่วนอื่นทั้งเกมเรียกผ่าน Storage.get/set/remove เท่านั้น ห้ามเรียก localStorage ตรงๆ ที่อื่น

const Storage = {
  get(key, defaultValue = null) {
    const raw = localStorage.getItem(key);
    if (raw === null) return defaultValue;
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.error(`Storage.get: parse error สำหรับ key "${key}"`, e);
      return defaultValue;
    }
  },

  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  has(key) {
    return localStorage.getItem(key) !== null;
  }
};
