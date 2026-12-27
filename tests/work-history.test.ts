import assert from "node:assert/strict";
import { test } from "vitest";
import type { Role } from "../shared/career.ts";
import { formatWorkDate, formatWorkPeriod } from "../shared/work-history.ts";

function role(fields: Partial<Role> = {}): Role {
  return {
    id: "developer",
    employer: { name: "Example employer" },
    title: "Developer",
    start: "2026-02",
    ...fields,
  };
}

for (const [value, expected] of [
  ["2026", "2026"],
  ["2026-02", "Feb 2026"],
  ["2026-02-02", "2 Feb 2026"],
  ["0001-01", "Jan 1"],
  ["0099-12-31", "31 Dec 99"],
] satisfies [string, string][]) {
  test(`work date ${value} keeps its supplied precision`, () => {
    assert.equal(formatWorkDate(value), expected);
  });
}

test("explicit end dates keep both boundaries at their supplied precision", () => {
  const entry = role({ start: "2024", end: "2025-03" });
  for (const asOf of ["2023-01-01", "2024-03-01", "2026-11-02", "2029-01-01"]) {
    assert.equal(formatWorkPeriod(entry, asOf), "2024 to Mar 2025");
  }
});

test("open roles say present only when their supplied start period has begun", () => {
  const entry = role({ start: "2026-02" });
  assert.equal(formatWorkPeriod(entry, "2026-01-31"), "From Feb 2026");
  assert.equal(formatWorkPeriod(entry, "2026-02-01"), "Feb 2026 to present");
});
