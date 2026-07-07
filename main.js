// main.js
// จุดเริ่มเกม: โหลดตัวละคร, ผูก event อัพโหลดไฟล์ activities.csv เข้ากับระบบ EXP/กล่องสุ่ม/แบช

document.addEventListener("DOMContentLoaded", () => {
  const character = Character.load();
  Character.render(character);
  updateUI(character);

  document.getElementById("csv-upload").addEventListener("change", handleCsvUpload);
});

function handleCsvUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const newLogs = Parser.processActivities(reader.result);

    if (newLogs.length === 0) {
      alert("ไม่พบกิจกรรมใหม่ (อาจนับไปแล้ว หรือไม่มีกิจกรรมที่ตรงเงื่อนไข Hike + EXP)");
      return;
    }

    let character = Character.load();
    let leveledUpTotal = [];

    // นับ EXP แยกทุกรายการ ไม่ group รวมวัน
    for (const log of newLogs) {
      const result = ExpSystem.addExp(character, log.expGained);
      character = result.character;
      leveledUpTotal = leveledUpTotal.concat(result.leveledUpTimes);
    }

    Character.save(character);

    // เปิดกล่องสุ่ม 1 ใบต่อการอัพเลเวล 1 ครั้ง
    const gachaResults = leveledUpTotal.map(() => Gacha.open());

    // เช็คแบชใหม่จาก hike_logs ทั้งหมด (ไม่ใช่แค่รอบนี้ เพราะเงื่อนไขบางอันเป็นยอดสะสม)
    const allLogs = Storage.get("hike_logs", []);
    const newBadges = Badges.checkNewBadges(allLogs);

    updateUI(character);
    showUploadSummary(newLogs, leveledUpTotal, gachaResults, newBadges);
  };
  reader.readAsText(file);
}

function updateUI(character) {
  document.getElementById("level-display").textContent = `Lv. ${character.level}`;
  document.getElementById("exp-display").textContent =
    `${character.exp} / ${ExpSystem.expRequiredForLevel(character.level)} EXP`;
}

function showUploadSummary(newLogs, leveledUp, gachaResults, newBadges) {
  // TODO: แทนที่ alert ด้วย modal ในธีมเกม เมื่อทำหน้า UI จริง
  let msg = `เพิ่ม EXP จาก ${newLogs.length} กิจกรรมใหม่\n`;
  if (leveledUp.length > 0) msg += `อัพเลเวล! ตอนนี้เลเวล ${leveledUp[leveledUp.length - 1]}\n`;
  gachaResults.forEach(r => (msg += `ได้กล่องสุ่ม: ${r.item} (${r.rarity})\n`));
  newBadges.forEach(b => (msg += `ปลดล็อคแบชใหม่: ${b.name}\n`));
  alert(msg);
}
