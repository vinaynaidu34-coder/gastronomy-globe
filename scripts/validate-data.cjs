const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const source = fs.readFileSync("data.js", "utf8");
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const cities = sandbox.window.GASTRONOMY_DATA.cities;
const designated = cities.filter(c => c.verified === true);
assert.equal(designated.length, 66, "Expected 66 UNESCO Gastronomy cities");
assert.equal(new Set(cities.map(c => c.id)).size, cities.length, "Destination IDs must be unique");
for (const c of cities) {
  assert.ok(c.id && c.name && c.country && c.region, "Every destination needs identity fields");
  assert.ok(Number.isFinite(c.lat) && c.lat >= -90 && c.lat <= 90, c.name + ": invalid latitude");
  assert.ok(Number.isFinite(c.lng) && c.lng >= -180 && c.lng <= 180, c.name + ": invalid longitude");
  assert.ok(c.source, c.name + ": source provenance missing");
  if (c.verified) assert.ok(c.year && c.unesco, c.name + ": UNESCO metadata missing");
}
assert.equal(cities.filter(c => c.id === "matara" && c.verified === false).length, 1, "Matara must remain clearly non-designated");
const html = fs.readFileSync("index.html", "utf8");
for (const asset of ["styles.css", "data.js", "app.js"]) assert.ok(html.includes(asset), "Missing asset reference: " + asset);
console.log("Data validation passed: " + designated.length + " UNESCO cities; " + cities.length + " total destinations.");
