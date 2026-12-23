import { readdir } from "node:fs/promises";

for (const dir of await readdir(".")) {
  if (dir.endsWith("_winter")) {
    console.log("public/img/game/obstacles/" + dir);
  }
}
