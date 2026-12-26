// Exports every picture of this site from the game's own art. No packages needed: Node 20+ and Google Chrome.
//   node tools/build-assets.mjs <WoodYouStack repo> [folder with screenshots 1.png to 6.png, 1440x2560, no captions]
// Fonts are made by tools/build-fonts.py. See README.md, "Art".
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const [, , game, shots] = process.argv;
if (!game || !fs.existsSync(path.join(game, "Assets/_Game/Art"))) {
  console.error("Usage: node tools/build-assets.mjs <path of the WoodYouStack repo> [folder with screenshots]");
  process.exit(1);
}
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "../assets/img");
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "wys-assets-"));

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  if (req.method === "POST") {
    const parts = [];
    req.on("data", (d) => parts.push(d));
    req.on("end", () => {
      const body = Buffer.concat(parts);
      res.end("ok");
      if (url === "/log") return console.log(body.toString());
      if (url === "/done") return stop(0);
      const file = path.normalize(path.join(out, url));
      if (!file.startsWith(path.normalize(out))) return;
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, body);
      console.log(url.slice(1).padEnd(34), (body.length / 1024).toFixed(0) + " KB");
    });
    return;
  }
  const file = url === "/" ? path.join(here, "build-assets.html") : url.startsWith("/shots/") ? path.join(shots || "/nowhere", path.basename(url)) : path.join(game, url);
  if (!fs.existsSync(file)) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", file.endsWith(".html") ? "text/html" : "image/png");
  fs.createReadStream(file).pipe(res);
});

let browser;
function stop(code) {
  browser?.kill();
  server.close();
  setTimeout(() => { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); process.exit(code); }, 800);
}

server.listen(0, "127.0.0.1", () => {
  browser = spawn(chrome, ["--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${profile}`,
    "--remote-debugging-port=0", `http://127.0.0.1:${server.address().port}/`], { stdio: "ignore" });
  setTimeout(() => { console.error("Timed out."); stop(1); }, 240000).unref();
});
