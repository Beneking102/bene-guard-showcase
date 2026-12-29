import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import data from "../src/data/demo.json" with { type: "json" };
import { tokenize } from "../src/lib/highlight.ts";

type Lines = Array<{ line: number; counts: Record<string, number>; items: Array<{ id: string; text: string; url?: string }> }>;
const count = (lines: Lines) => lines.reduce((sum, { counts }) => sum + Object.values(counts).reduce((a, b) => a + b, 0), 0);

test("the page shows the demo project exactly as it is in this repository", () => {
  for (const file of data.files) {
    const code = readFileSync(new URL(`../demo-project/${file.name}`, import.meta.url), "utf8").replaceAll("\r\n", "\n").trimEnd();
    assert.equal(file.code, code, file.name);
  }
});

test("every finding belongs to a line, and the total is right", () => {
  assert.equal(data.files.reduce((sum, file) => sum + count(file.lines as Lines), 0), data.total);
  for (const file of data.files) {
    for (const { line, items } of file.lines as Lines) {
      const text = file.code.split("\n")[line];
      assert.ok(text?.trim(), `${file.name}:${line + 1}`);
      for (const item of items) {
        assert.doesNotMatch(item.text, /[\u2013\u2014]/);
        if (item.url) assert.match(item.url, /^https:\/\/osv\.dev\/vulnerability\/[\w-]+$/);
      }
    }
  }
});

test("the quick fixes leave one decision open", () => {
  const fixed = data.files.find((file) => file.fixed)?.fixed;
  assert.equal(count(fixed?.lines as Lines), 1);
  assert.equal(fixed?.lines[0]?.items[0]?.id, "Access-Control-Allow-Origin");
});

test("splits code into coloured parts without losing a character", () => {
  for (const file of data.files) for (const line of file.code.split("\n")) assert.equal(tokenize(line).map(({ text }) => text).join(""), line);
  assert.deepEqual(tokenize("const a = 'https://x.y'; // note").map(({ kind }) => kind), ["word", "plain", "text", "plain", "comment"]);
});
