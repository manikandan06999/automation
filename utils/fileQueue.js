import fs from "fs";
import path from "path";

export async function addTaskToFileQueue(filePath, data) {
  const dir = path.dirname(filePath);

  // ✅ Ensure directory exists
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}
