import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const sources = readdirSync("src", { recursive: true })
  .filter(path => /\.tsx?$/.test(path))
  .map(path => [path, readFileSync(join("src", path), "utf8")]);

function reject(pattern, files = sources) {
  const paths = files.filter(([, text]) => pattern.test(text)).map(([path]) => path);
  assert.deepEqual(paths, []);
}

test("no simulated endorsements, aggregates or legacy rating reads", () => {
  reject(/\b(?:rating|reviewCount|isBestseller|testimonials|press_logos|marketplace_logos|trust_badges)\b/i);
});

test("no hard-coded checkout contacts or generated customer identities", () => {
  const customerFiles = sources.filter(([path]) => /seedData|auth|orders|login|account|CartDrawer|Footer|WhatsApp/i.test(path));
  reject(/(?:shipping(?:Name|Email|Phone|Address|City|Pincode)|\bname|\bemail|\bphone):\s*(?:user\?\.\w+\s*\|\|\s*)?["\x60][^"\x60\n]+["\x60]|setLoginEmail\("[^"]+@|generatedEmail|(?:tel:|mailto:|wa\.me\/)\S+|user\?\.phone\s*\|\|\s*"[\d+]/, customerFiles);
});

test("no unsubstantiated comparison prices in storefront components", () => {
  reject(/originalPrice\s*>|originalPrice:\s*Math\.round/);
});
