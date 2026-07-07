// badges.js
// ระบบแบช/อาชีฟเมนต์แบบเข็มลูกเสือ ปลดล็อคจากเงื่อนไขที่คำนวณจาก hike_logs ทั้งหมด

const BADGES_KEY = "unlocked_badges";

// นิยามแบชและเงื่อนไขปลดล็อคไว้ตรงนี้ที่เดียว — เพิ่มแบชใหม่แค่ push object เข้าลิสต์นี้
const BADGE_DEFINITIONS = [
  {
    id: "first_hike",
    name: "ก้าวแรก",
    check: stats => stats.totalHikes >= 1
  },
  {
    id: "distance_10km",
    name: "นักเดินหน้าใหม่ (10 กม. สะสม)",
    check: stats => stats.totalDistanceKm >= 10
  },
  {
    id: "distance_50km",
    name: "นักเดินตัวจริง (50 กม. สะสม)",
    check: stats => stats.totalDistanceKm >= 50
  }
  // TODO: แบชเดินตอนกลางคืน ต้องดึง timestamp จาก Strava มาด้วย (ยังไม่มีในโครงสร้างปัจจุบัน)
];

const Badges = {
  // สรุป stats รวมจาก hike_logs ทั้งหมด ใช้เป็น input ให้เงื่อนไขแบชเช็ค
  computeStats(hikeLogs) {
    return {
      totalHikes: hikeLogs.length,
      totalDistanceKm: hikeLogs.reduce((sum, log) => sum + log.distanceKm, 0)
    };
  },

  // เช็คแบชทั้งหมด คืนค่าเฉพาะแบชที่เพิ่งปลดล็อครอบนี้ (ไม่คืนแบชเก่าที่ปลดไปแล้ว)
  checkNewBadges(hikeLogs) {
    const unlocked = new Set(Storage.get(BADGES_KEY, []));
    const stats = this.computeStats(hikeLogs);
    const newlyUnlocked = [];

    for (const badge of BADGE_DEFINITIONS) {
      if (!unlocked.has(badge.id) && badge.check(stats)) {
        unlocked.add(badge.id);
        newlyUnlocked.push(badge);
      }
    }

    Storage.set(BADGES_KEY, [...unlocked]);
    return newlyUnlocked;
  }
};
