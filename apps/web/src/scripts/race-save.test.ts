import assert from "node:assert/strict";
import { test } from "node:test";
import { missingSourceFields, remixCloud, remixExtras, remixId, saveBody, savedCsv, withParentIcons } from "./race-save.ts";

test("remixCloud only honors the default origin or localhost", () => {
  const fallback = "https://cloud.chartkit.dev";
  assert.equal(remixCloud(null, fallback), fallback);
  assert.equal(remixCloud("http://127.0.0.1:8787", fallback, "localhost"), "http://127.0.0.1:8787");
  assert.equal(remixCloud("http://127.0.0.1:8787", fallback, "chartkit.dev"), fallback);
  assert.equal(remixCloud("https://cloud.chartkit.dev/x", fallback), fallback);
  assert.equal(remixCloud("https://evil.example", fallback), fallback);
  assert.equal(remixCloud("not a url", fallback), fallback);
});

test("remixId accepts only race ids", () => {
  assert.equal(remixId("abcDEF012_-x"), "abcDEF012_-x");
  assert.equal(remixId("../../x"), null);
  assert.equal(remixId(null), null);
});

test("savedCsv keeps column order, nulls, and quoting", () => {
  const csv = savedCsv({
    spec: { title: "T", x: "when", series: [{ name: "B, c" }, { name: "A" }] },
    data: [
      { when: "2024-01", A: 1, "B, c": null },
      { when: "2024-02", A: 2, "B, c": 3 },
    ],
  });
  assert.equal(csv, 'when,"B, c",A\n2024-01,,1\n2024-02,3,2\n');
});

test("savedCsv writes series names over renamed fields", () => {
  const csv = savedCsv({ spec: { title: "T", x: "m", series: [{ name: "Wind power", field: "wind" }] }, data: [{ m: "2024-01", wind: 4 }, { m: "2024-02", wind: 5 }] });
  assert.equal(csv, "m,Wind power\n2024-01,4\n2024-02,5\n");
});

test("remixExtras keeps the options the form cannot edit", () => {
  assert.deepEqual(remixExtras({ title: "T", subtitle: "S", scale: "follow", digits: 1, connectNulls: false, unit: "u" }), { scale: "follow", digits: 1, connectNulls: false });
});

test("withParentIcons restores icons by series name", () => {
  const icon = "data:image/png;base64,AAAA";
  assert.deepEqual(withParentIcons([{ name: "A" }, { name: "B" }], [{ name: "A", icon }]), [{ name: "A", icon }, { name: "B" }]);
});

test("saveBody splits rows from options and keeps the parent", () => {
  const body = saveBody(
    { title: "T", width: 1280, height: 720, data: [{ m: "2024-01", a: 1 }] },
    { sources: [{ name: " Ember ", url: " https://ember-energy.org ", asOf: "2026-11-30", notes: " " }], notes: "", remixedFrom: "abcDEF012_-x" },
  );
  assert.deepEqual(body, {
    spec: { title: "T" },
    data: [{ m: "2024-01", a: 1 }],
    sources: [{ name: "Ember", url: "https://ember-energy.org", asOf: "2026-11-30" }],
    remixedFrom: "abcDEF012_-x",
  });
});

test("missingSourceFields names each required field", () => {
  assert.deepEqual(missingSourceFields([]), ["a source"]);
  assert.deepEqual(missingSourceFields([{ name: "", url: "ftp://x", asOf: "Nov 30" }]), ["source name", "source URL", "data as-of date"]);
  assert.deepEqual(missingSourceFields([{ name: "Ember", url: "https://ember-energy.org", asOf: "2026-11-30" }]), []);
});
