// Reads a line from the terminal without showing what is typed (shows * instead).
export function askHidden(prompt) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process;
    stdout.write(prompt);
    if (!stdin.isTTY) {
      // Piped input (for testing): read one line
      let buf = "";
      stdin.setEncoding("utf8");
      const onData = (d) => {
        buf += d;
        const i = buf.indexOf("\n");
        if (i >= 0) {
          stdin.off("data", onData);
          stdin.pause();
          const rest = buf.slice(i + 1);
          if (rest) stdin.unshift(rest);
          stdout.write("\n");
          resolve(buf.slice(0, i).replace(/\r$/, ""));
        }
      };
      stdin.on("data", onData);
      stdin.resume();
      return;
    }
    let value = "";
    stdin.setRawMode(true);
    stdin.setEncoding("utf8");
    stdin.resume();
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === "\r" || ch === "\n") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.off("data", onData);
          stdout.write("\n");
          resolve(value);
          return;
        }
        if (ch === "\u0003") {
          stdout.write("\n");
          process.exit(130); // Ctrl+C
        }
        if (ch === "\u007f" || ch === "\b") {
          if (value.length) {
            value = value.slice(0, -1);
            stdout.write("\b \b");
          }
          continue;
        }
        if (ch >= " ") {
          value += ch;
          stdout.write("*");
        }
      }
    };
    stdin.on("data", onData);
  });
}

export function askLine(prompt) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process;
    stdout.write(prompt);
    let buf = "";
    stdin.setEncoding("utf8");
    const onData = (d) => {
      buf += d;
      const i = buf.indexOf("\n");
      if (i >= 0) {
        stdin.off("data", onData);
        stdin.pause();
        const rest = buf.slice(i + 1);
        if (rest) stdin.unshift(rest);
        resolve(buf.slice(0, i).replace(/\r$/, ""));
      }
    };
    stdin.on("data", onData);
    stdin.resume();
  });
}
