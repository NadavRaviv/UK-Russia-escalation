import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

function pageEvents() {
  const html = fs.readFileSync("uk-russia-merged-timeline.html", "utf8");
  const start = html.indexOf("const EVENTS = ");
  const end = html.indexOf("\n];\n", start);
  return Function(html.slice(start, end + 3) + "\nreturn EVENTS;")();
}

function dataEvents() {
  const src = fs.readFileSync("redesign-options/options-data.js", "utf8");
  const start = src.indexOf("window.UKRU = ");
  const json = src.slice(start + "window.UKRU = ".length).replace(/;\s*$/, "");
  return JSON.parse(json).events;
}

test("the live pages still carry every current HTML file", () => {
  for (const file of [
    "index.html",
    "uk-russia-merged-timeline.html",
    "uk-russia-plot.html",
    "uk-russia-ladder.html",
    "site-nav.js",
    "uk-russia-tokens.css",
  ]) {
    assert.equal(fs.existsSync(file), true, file);
  }
});

test("the audit is still 78 events, with the same side split", () => {
  const page = pageEvents();
  const data = dataEvents();
  assert.equal(page.length, 78);
  assert.equal(data.length, 78);
  assert.deepEqual(
    data.map((event) => event.date),
    page.map((event) => event.date),
  );
  assert.equal(page.filter((event) => event.side === "ru").length, 31);
  assert.equal(page.filter((event) => event.side === "uk").length, 45);
  assert.equal(page.filter((event) => event.side === "ot").length, 2);
  assert.deepEqual(
    [1, 2, 3, 4].map((band) => page.filter((event) => event.band === band).length),
    [17, 42, 11, 8],
  );
});

test("each live page mounts the React affectUI island without dropping its scripts", () => {
  const pages = {
    "index.html": ["./redesign-options/options-data.js", "./site-nav.js", "./js/ukru-affectui.js"],
    "uk-russia-merged-timeline.html": ["./redesign-options/options-data.js", "./site-nav.js", "./js/ukru-affectui.js"],
    "uk-russia-plot.html": ["./redesign-options/options-data.js", "./site-nav.js", "./js/ukru-affectui.js"],
    "uk-russia-ladder.html": ["./redesign-options/options-data.js", "./site-nav.js", "./js/ukru-affectui.js"],
  };
  for (const [file, scripts] of Object.entries(pages)) {
    const html = fs.readFileSync(file, "utf8");
    assert.match(html, /id="ukru-affectui"/);
    assert.match(html, /ukru-affectui\.css/);
    for (const src of scripts) assert.equal(html.includes(src), true, `${file} ${src}`);
  }
});
