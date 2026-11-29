// Checks whether a password matches a scrypt: line, without signing in.
// Run:  npm run check-password
import { scryptSync, timingSafeEqual } from "node:crypto";
import { askHidden, askLine } from "./hidden-input.mjs";

const line = await askLine("Paste the scrypt: line from Vercel: ");
const pw = await askHidden("Password (typing is hidden): ");
console.log("");
const [kind, salt, hash] = line.trim().split(":");
if (kind !== "scrypt" || !salt || !hash) {
  console.log("✗ That line is not complete. It must look like scrypt:xxxx:yyyy (two colons).");
  process.exit(1);
}
const expected = Buffer.from(hash, "base64");
if (expected.length !== 64) {
  console.log("✗ The line is cut short — copy it again, all the way to the end.");
  process.exit(1);
}
const actual = scryptSync(pw.normalize("NFKC"), Buffer.from(salt, "base64"), 64, { N: 16384, r: 8, p: 1 });
console.log(timingSafeEqual(actual, expected) ? "✓ The password matches this line." : "✗ The password does NOT match this line.");
process.exit(0);
