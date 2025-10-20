#!/usr/bin/env node

const fs = require("node:fs");
const path = require("node:path");

const [fileArg] = process.argv.slice(2);

if (!fileArg) {
  console.error("Usage: node scripts/tee.js <file>");
  process.exit(1);
}

const filePath = path.resolve(process.cwd(), fileArg);
const stream = fs.createWriteStream(filePath, { flags: "a" });

const forward = (chunk) => {
  if (!chunk) return;
  process.stdout.write(chunk);
  stream.write(chunk);
};

process.stdin.on("data", forward);

process.stdin.on("end", () => {
  stream.end();
});

process.stdin.on("error", (error) => {
  console.error("stdin error:", error);
  stream.end();
});

stream.on("error", (error) => {
  console.error("tee write error:", error);
});

process.on("SIGINT", () => {
  stream.end();
  process.exit();
});

process.on("SIGTERM", () => {
  stream.end();
  process.exit();
});

process.on("exit", () => {
  if (!stream.destroyed) {
    stream.end();
  }
});
