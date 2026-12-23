import fs from "node:fs";
const html = fs.readFileSync("content/course.html", "utf8");
fs.writeFileSync("content/course.mjs", "export default " + JSON.stringify(html) + ";\n");
