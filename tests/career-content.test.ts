import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { parse as parseYaml } from "yaml";
import { careerSchema } from "../shared/career.ts";

test("the actual career YAML validates without changing supplied fields or date precision", () => {
  const source = readFileSync(new URL("../content/career.yml", import.meta.url), "utf8");
  const authored = parseYaml(source);
  assert.deepEqual(careerSchema.parse(authored), authored);
});
