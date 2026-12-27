import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { parseMarkdown } from "@nuxtjs/mdc/runtime/parser/index";
import { selectCurrent, type Role } from "../shared/career.ts";
import { currentRoleSentence, homeSchema } from "../shared/home.ts";

const source = readFileSync(new URL("../content/index.md", import.meta.url), "utf8");
const document = await parseMarkdown(source);
const fixtureCopy = { rolePrefix: "I'm a", employerPrefix: "at the" };
const fixtureHome = {
  title: "Example home",
  description: "Example description.",
  ...fixtureCopy,
};
const asOf = "2026-11-02";

function role(fields: Partial<Role> = {}): Role {
  return {
    id: "developer",
    title: "Full-stack Developer",
    employer: { name: "Evangelische Omroep" },
    start: "2026-02",
    ...fields,
  };
}

test("the home Markdown supplies editable copy without an authored path", () => {
  homeSchema.parse(document.data);
  assert.equal("path" in document.data, false);
});

test("work history is hidden by default when the home flag is omitted", () => {
  assert.equal(homeSchema.parse(fixtureHome).showWorkHistory, false);
});

test("the work history flag rejects strings instead of treating them as booleans", () => {
  for (const showWorkHistory of ["true", "false"]) {
    assert.equal(homeSchema.safeParse({ ...fixtureHome, showWorkHistory }).success, false);
  }
});

test("the home body has one current role inside a paragraph with explicit data bindings", () => {
  type Node = (typeof document.body.children)[number];
  let currentRoleCount = 0;

  function visit(node: Node, ancestors: Node[] = []) {
    if (node.type !== "element") return;
    if (node.tag === "current-role") {
      currentRoleCount++;
      assert.ok(ancestors.some((ancestor) => ancestor.type === "element" && ancestor.tag === "p"));
      assert.deepEqual(node.props, {
        ":selection": "currentSelection",
        ":role-prefix": "rolePrefix",
        ":employer-prefix": "employerPrefix",
      });
    }
    for (const child of node.children) visit(child, [...ancestors, node]);
  }

  for (const child of document.body.children) visit(child);
  assert.equal(currentRoleCount, 1);
});

test("none describes missing career data without claiming unemployment", () => {
  assert.equal(
    currentRoleSentence({ kind: "none" }, fixtureCopy),
    "I don't have a current role listed.",
  );
});

test("multiple active roles without a primary produce an honest ambiguity sentence", () => {
  const roles = [role(), role({ id: "second", employer: { name: "Another employer" } })];
  assert.equal(
    currentRoleSentence(selectCurrent({ roles }, asOf), fixtureCopy),
    "More than one current role is listed.",
  );
});

test("title and employer edits propagate", () => {
  const updated = role({ title: "Platform Engineer", employer: { name: "New Employer" } });
  assert.equal(
    currentRoleSentence(selectCurrent({ roles: [updated] }, asOf), fixtureCopy),
    "I'm a platform engineer at the New Employer.",
  );
});

test("authors can change the article and employer prefix without changing the component", () => {
  const updated = role({ title: "Engineer", employer: { name: "Acme" } });
  assert.equal(
    currentRoleSentence(selectCurrent({ roles: [updated] }, asOf), {
      rolePrefix: "I'm an",
      employerPrefix: "at",
    }),
    "I'm an engineer at Acme.",
  );
});

test("acronyms in a job title keep their capitals", () => {
  const updated = role({ title: "Senior PHP Developer", employer: { name: "Acme" } });
  assert.equal(
    currentRoleSentence(selectCurrent({ roles: [updated] }, asOf), fixtureCopy),
    "I'm a senior PHP developer at the Acme.",
  );
});
