import fs from "fs";

export function save(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}
