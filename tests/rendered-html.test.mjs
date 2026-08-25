import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const clientDirectory = new URL("../dist/client/", import.meta.url);

async function renderedPage(path) {
  return readFile(new URL(path, clientDirectory), "utf8");
}

test("exports the complete French portfolio", async () => {
  const home = await renderedPage("index.html");
  const contact = await renderedPage("contact/index.html");
  const project = await renderedPage("projects/optimisation-catapultage-aeronef/index.html");

  assert.match(home, /<html lang="fr">/i);
  assert.match(home, /Étienne Mary — Ingénieur en robotique &amp; IA/);
  assert.match(home, /Je conçois des systèmes intelligents/);
  assert.match(contact, /mailto:etienne\.mary@outlook\.fr/);
  assert.match(project, /Catapulte aéronautique \| Étienne Mary/);
  assert.match(project, /2,87 m/);
  if (process.env.GITHUB_PAGES === "true") {
    assert.match(home, /href="\/etienne-mary-portfolio-source\/assets\//);
    assert.match(home, /href="\/etienne-mary-portfolio-source\/projects\//);
    assert.match(project, /href="\/etienne-mary-portfolio-source\/tipe-catapultage-aeronef\.pdf"/);
  }
  assert.doesNotMatch(home, /I build intelligent systems/);
});
