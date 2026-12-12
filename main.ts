const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const lines = fs.readFileSync("/input/" + name, "utf8").split("\n");
const t = Number(lines[0]);
let out = "";
for (let i = 1; i <= t; i++) {
  out += lines[i].replace(/(.)\1*/g, (m) => m.length + m[0]) + "\n";
}
fs.writeFileSync("/output/" + name.slice(0, -2) + "out", out);
