// Copies only the files the game needs into build/desktop for electron-builder.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const target = path.join(root, "build/desktop");
const game = path.join(target, "game");
const manifest = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));

await rm(target, { recursive: true, force: true });
await mkdir(path.join(game, "docs/images"), { recursive: true });
for (const entry of ["index.html", "css", "js", "LICENSE"])
  await cp(path.join(root, entry), path.join(game, entry), { recursive: true });
for (const image of ["icon-192.png", "icon-512.png", "banner.jpg"])
  await cp(path.join(root, "docs/images", image), path.join(game, "docs/images", image));
for (const file of ["main.cjs", "paths.cjs"]) await cp(path.join(root, "desktop", file), path.join(target, file));
await writeFile(
  path.join(target, "package.json"),
  JSON.stringify(
    {
      name: manifest.name,
      productName: "Cyber Dash",
      desktopName: "cyber-dash.desktop",
      version: manifest.version,
      description: manifest.description,
      author: { name: "Pierreg99", email: "123119575+Pierreg99@users.noreply.github.com" },
      license: manifest.license,
      main: "main.cjs",
    },
    null,
    2,
  ) + "\n",
);
console.log(`Staged Cyber Dash ${manifest.version} for desktop packaging.`);
