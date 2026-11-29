// Turns a password into a hash for the desk's settings, so the password itself
// is never stored anywhere. Run:  npm run hash-password
import { scryptSync, randomBytes } from "node:crypto";
import { askHidden } from "./hidden-input.mjs";

const pw = await askHidden("Password (at least 12 characters, typing is hidden): ");
if (pw.length < 12) {
  console.error("Please use at least 12 characters.");
  process.exit(1);
}
const again = await askHidden("Type it again: ");
if (again !== pw) {
  console.error("The two passwords are different. Please run it again.");
  process.exit(1);
}
const salt = randomBytes(16);
const hash = scryptSync(pw.normalize("NFKC"), salt, 64, { N: 16384, r: 8, p: 1 });
console.log("\nCopy this whole line into the setting (..._PASSWORD_HASH):\n");
console.log("scrypt:" + salt.toString("base64") + ":" + hash.toString("base64"));
