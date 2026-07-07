// parser.js
// อ่าน activities.csv จาก Strava export -> filter Hike+EXP -> กันซ้ำด้วย Activity ID -> คำนวณ EXP
//
// ⚠️ สำคัญ: ยังไม่เคยเห็นไฟล์ activities.csv จริง ชื่อคอลัมน์ด้านล่าง (Type, Name, Distance,
// Activity ID) เป็น "ค่าคาดเดา" ตามชื่อที่ Strava มักใช้ ต้องเปิดไฟล์จริงเช็คก่อนใช้งานจริง
// จุดที่ต้องเช็ค: 1) ชื่อคอลัมน์ตรงเป๊ะ 2) หน่วยระยะทาง (เมตรหรือกิโลเมตร)

const HIKE_LOGS_KEY = "hike_logs"; // ลิสต์ของ { activityId, name, distanceKm, expGained, date }

const Parser = {
  // csvText: เนื้อไฟล์ activities.csv แบบ string ดิบ
  // NOTE: ตอนนี้ split มือแบบง่ายๆ เป็น stub — พอเจอไฟล์จริงแนะนำเปลี่ยนไปใช้ library
  // อย่าง PapaParse เพราะ CSV จริงมักมี comma ในค่า (เช่นชื่อกิจกรรม) ที่ split ตรงๆ พังได้
  parseCsv(csvText) {
    const lines = csvText.trim().split("\n");
    const headers = lines[0].split(",").map(h => h.trim());
    return lines.slice(1).map(line => {
      const values = line.split(",");
      const row = {};
      headers.forEach((h, i) => (row[h] = values[i]));
      return row;
    });
  },

  // filter เฉพาะกิจกรรมที่เป็น Hike และมีคำว่า "exp" อยู่ในชื่อ (ไม่สนตัวพิมพ์เล็ก/ใหญ่)
  filterHikeExpRows(rows) {
    return rows.filter(row => {
      const type = row["Type"] || row["Activity Type"]; // TODO: เช็คชื่อคอลัมน์จริง
      const name = row["Name"] || row["Activity Name"];
      return type === "Hike" && !!name && name.toLowerCase().includes("exp");
    });
  },

  // แปลงระยะทางดิบเป็นกิโลเมตร
  // TODO: เช็คไฟล์จริงว่าหน่วยเป็นเมตรหรือกิโลเมตรอยู่แล้ว แล้วลบ/ปรับการหารตรงนี้
  toDistanceKm(rawDistance) {
    const value = parseFloat(rawDistance);
    return value / 1000; // สมมติว่าเป็นเมตรไว้ก่อน
  },

  // ประมวลผลไฟล์ทั้งหมด คืนค่าเฉพาะรายการ EXP ใหม่ที่ยังไม่เคยนับ
  // ผู้ใช้อัพโหลดไฟล์เต็มซ้ำๆ ได้เรื่อยๆ เพราะกันซ้ำด้วย Activity ID ตรงนี้
  processActivities(csvText) {
    const existingLogs = Storage.get(HIKE_LOGS_KEY, []);
    const existingIds = new Set(existingLogs.map(log => log.activityId));

    const rows = this.parseCsv(csvText);
    const hikeExpRows = this.filterHikeExpRows(rows);

    const newLogs = [];
    for (const row of hikeExpRows) {
      const activityId = row["Activity ID"] || row["ID"]; // TODO: เช็คชื่อคอลัมน์จริง
      if (!activityId || existingIds.has(activityId)) continue; // ข้ามถ้าเคยนับแล้ว

      const distanceKm = this.toDistanceKm(row["Distance"]);
      const expGained = ExpSystem.calcExpFromDistance(distanceKm);

      newLogs.push({
        activityId,
        name: row["Name"] || row["Activity Name"],
        distanceKm,
        expGained,
        date: row["Activity Date"] || row["Date"]
      });
    }

    if (newLogs.length > 0) {
      Storage.set(HIKE_LOGS_KEY, [...existingLogs, ...newLogs]);
    }

    return newLogs; // main.js เอาไปบวก EXP และเช็คเลเวล/แบชต่อ
  }
};
