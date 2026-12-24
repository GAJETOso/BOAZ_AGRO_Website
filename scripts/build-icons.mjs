// Rebuilds favicon.ico and apple-icon.png from the one logo drawing. Run: npm run icons
import { writeFileSync } from "node:fs";
import sharp from "sharp";

const source = "src/app/icon.svg";
const sizes = [16, 32, 48];

const pngs = await Promise.all(
  sizes.map((size) => sharp(source, { density: 300 }).resize(size, size).png().toBuffer()),
);

// An .ico file is a 6-byte header, one 16-byte entry per size, then the PNGs.
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const entry = 6 + 16 * i;
  header[entry] = size;
  header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(pngs[i].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += pngs[i].length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([header, ...pngs]));

// Phone home screens: a solid square behind the hexagon, because iOS fills transparency with black.
const mark = await sharp(source, { density: 600 }).resize(140, 140).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#0A2212" } })
  .composite([{ input: mark, gravity: "center" }])
  .png()
  .toFile("src/app/apple-icon.png");
