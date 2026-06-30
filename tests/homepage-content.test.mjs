import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const files = [
  "app/layout.tsx",
  "app/page.tsx",
  "components/Navigation.tsx",
  "components/sections/Hero.tsx",
  "components/sections/ProblemSection.tsx",
  "components/sections/OfferLadder.tsx",
  "components/sections/LeadMagnet.tsx",
  "components/sections/Pricing.tsx",
  "components/sections/FAQ.tsx",
  "components/sections/Footer.tsx",
];

const source = files
  .filter((file) => existsSync(join(root, file)))
  .map((file) => readFileSync(join(root, file), "utf8"))
  .join("\n");

assert.match(
  source,
  /Your AI-built app is demo-ready\. We make it launch-ready\./,
  "homepage should lead with the AI-built app launch-readiness headline",
);

assert.match(
  source,
  /AI App Launch Checklist & Production Readiness Audit \| Charcoal Labs/,
  "metadata should use the launch-readiness SEO title",
);

assert.match(
  source,
  /Turn your AI-built prototype into a launch-ready product/,
  "metadata should use the launch-readiness meta description",
);

assert.match(source, /Get the Free Launch Checklist/);
assert.match(source, /Run a Production Readiness Audit/);
assert.match(source, /View Production Kit/);
assert.match(source, /An IIT Alumni Initiative/);

const freeChecklistOccurrences = source.match(/Get the Free Launch Checklist/g) ?? [];
assert.ok(
  freeChecklistOccurrences.length >= 3,
  "free checklist CTA should appear at least three times",
);

const riskReportOccurrences = source.match(/Run a Production Readiness Audit|Run an Audit/g) ?? [];
assert.ok(
  riskReportOccurrences.length >= 2,
  "risk report CTA should appear at least twice",
);

for (const retiredPhrase of [
  "Book a Strategy Call",
  "Join Talent Network",
  "For Talent",
  "Starting at $10/hour",
]) {
  assert.ok(
    !source.includes(retiredPhrase),
    `retired agency funnel phrase should be removed: ${retiredPhrase}`,
  );
}
