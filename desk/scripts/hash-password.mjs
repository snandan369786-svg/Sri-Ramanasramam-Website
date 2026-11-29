// Turns a password into a hash for the desk's settings, so the password itself
// is never stored anywhere. Run:  npm run hash-password
import { scryptSync, randomBytes } from "node:crypto";
import { createInterface } from "node:readline";

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
// Hide what is typed: show a * for each character
rl._writeToOutput = (s) => {
  if (s.includes("Password")) rl.output.write(s);
  else rl.output.write("*");
};

rl.question("Password (at least 12 characters): ", (pw) => {
  rl.close();
  process.stdout.write("\n");
  if (pw.length < 12) {
    console.error("Please use at least 12 characters.");
    process.exit(1);
  }
  const salt = randomBytes(16);
  const hash = scryptSync(pw.normalize("NFKC"), salt, 64, { N: 16384, r: 8, p: 1 });
  console.log("\nCopy this whole line into the setting (..._PASSWORD_HASH):\n");
  console.log("scrypt:" + salt.toString("base64") + ":" + hash.toString("base64"));
});
