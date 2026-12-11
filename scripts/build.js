const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const name of ["index.html", "styles.css", "app.js", "manifest.webmanifest", "service-worker.js"]) {
  fs.copyFileSync(path.join(root, name), path.join(dist, name));
}

fs.cpSync(path.join(root, "icons"), path.join(dist, "icons"), { recursive: true });
console.log("Built static PWA in dist/");
