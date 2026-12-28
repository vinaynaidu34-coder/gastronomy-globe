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
const profileSource = fs.readFileSync("profiles.js", "utf8");
const profileSandbox = { window: {} };
vm.runInNewContext(profileSource, profileSandbox);
const profiles = profileSandbox.window.GASTRONOMY_PROFILES;
assert.equal(profiles.length, 66, "Expected sixty-six researched city field guides after Batch 16");
assert.equal(new Set(profiles.map(p => p.id)).size, profiles.length, "Profile IDs must be unique");
for (const p of profiles) {
  assert.ok(cities.some(c => c.id === p.id && c.verified), p.name + ": profile must map to a verified UNESCO city");
  assert.ok(p.overview && p.foods.length >= 3 && p.fieldwork.length >= 1, p.name + ": incomplete field guide");
  assert.ok(p.sources.length >= 1 && p.sources.every(s => /^https?:\/\//.test(s.url)), p.name + ": source URLs required");
  if (["uccn-loriano-polis", "uccn-enaventra", "uccn-ochabamba", "uccn-anama-ity", "uccn-araty", "uccn-an-ntonio", "uccn-yonkarahisar", "uccn-reqipa", "uccn-endigo", "uccn-ergamo", "uccn-e-rida", "uccn-ortoviejo", "uccn-angzho", "uccn-verstrand-ermans", "uccn-ohicon", "uccn-raidah", "uccn-ai-an", "uccn-ermanshah", "uccn-ching", "uccn-ankaran", "uccn-hetchabri", "uccn-oen", "uccn-aint-etersbrg", "uccn-anta-aria-da-eira", "uccn-hessaloniki", "uccn-ski", "uccn-attambang", "uccn-haozho", "uccn-riborg", "uccn-angneng-ity", "uccn-erakleion", "uccn-loilo-ity", "uccn-kongsamba", "uccn-l-adinah-l-nawwarah", "uccn-enca", "uccn-elowna", "uccn-anceston", "uccn-cknow", "uccn-anizales", "uccn-atosinhos", "uccn-anzho", "uccn-an-avier-de-oncomilla", "uccn-ongkhla", "uccn-aragoza"].includes(p.id)) {
    assert.ok(p.geographicScope && p.lastVerified === "2026-12-28" && p.verificationStatus, p.name + ": Batch 6–15 provenance metadata required");
  }
}
const html = fs.readFileSync("index.html", "utf8");
for (const asset of ["styles.css", "data.js", "profiles.js", "app.js"]) assert.ok(html.includes(asset), "Missing asset reference: " + asset);
console.log("Data validation passed: " + designated.length + " UNESCO cities; " + cities.length + " total destinations; " + profiles.length + " source-attributed city field guides.");
