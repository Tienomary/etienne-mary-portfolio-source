import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";
import test from "node:test";

const client = new URL("../dist/client/", import.meta.url);
const github = process.env.GITHUB_PAGES === "true";
const prefix = github ? "/etienne-mary-portfolio-source" : "";
const site = github ? "https://tienomary.github.io" + prefix : "https://etiennemary.fr";
const render = (page) => readFile(new URL(page + "index.html", client), "utf8");

test("exports the French site and its sharing metadata", async () => {
  const home = await render("");
  assert.match(home, /<html lang="fr">/i);
  assert.match(home, /Étienne Mary — Ingénieur en robotique &amp; IA/);
  assert.match(home, /Ingénieur en robotique &amp; doctorant/);
  assert.ok(home.includes(`href="${prefix}/_next/static/`));
  assert.ok(home.includes(`href="${prefix}/projects/"`));
  assert.ok(home.includes(`content="${site}/partage.png"`));
  assert.ok(home.includes(`href="${site}/favicon.svg"`));
  await access(new URL("partage.png", client));
  assert.match(await render("contact/"), /mailto:etienne\.mary@outlook\.fr/);
  const project = await render("projects/optimisation-catapultage-aeronef/");
  assert.match(project, /Catapulte aéronautique \| Étienne Mary/);
  assert.match(project, /2,87 m/);
  assert.ok(project.includes(`href="${prefix}/tipe-catapultage-aeronef.pdf"`));
});

test("links to the article and public CSI summary only", async () => {
  const files = ["article-conference.pdf", "synthese-csi-2026.pdf"];
  const exports = await readdir(client, { recursive: true });
  const pdfs = exports.filter((path) => path.endsWith(".pdf")).map((path) => path.replaceAll("\\", "/"));
  assert.deepEqual(pdfs.sort(), [...files.map((file) => "documents/" + file), "tipe-catapultage-aeronef.pdf"]);
  for (const file of files) {
    const path = "documents/" + file;
    for (const page of ["", "research/"]) {
      assert.ok((await render(page)).includes(`href="${prefix}/${path}"`));
    }
    const pdf = await readFile(new URL(path, client));
    assert.equal(pdf.toString("ascii", 0, 5), "%PDF-");
    assert.deepEqual(pdf, await readFile(new URL("../public/" + path, import.meta.url)));
  }
});

test("checks local links and images across all ten pages", async () => {
  const exports = await readdir(client, { recursive: true });
  const pages = exports.map((path) => path.replaceAll("\\", "/"))
    .filter((path) => path.endsWith("index.html") && !/^(404|_not-found)\//.test(path));
  assert.deepEqual(pages.sort(), [
    "about/index.html",
    "contact/index.html",
    "index.html",
    "projects/aircraft-digital-disassembly/index.html",
    "projects/gaussian-splatting/index.html",
    "projects/index.html",
    "projects/optimisation-catapultage-aeronef/index.html",
    "projects/robotic-laser-inspection/index.html",
    "projects/sisyfbots/index.html",
    "research/index.html",
  ]);
  for (const path of pages) {
    const html = await readFile(new URL(path, client), "utf8");
    for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
      assert.ok(href.startsWith(prefix + "/"), href);
      const local = href.slice(prefix.length + 1).split("#")[0];
      await access(new URL(!local || local.endsWith("/") ? local + "index.html" : local, client));
    }
  }
});

test("keeps the previous thesis implementation details out of the web pages and client bundles", async () => {
  const files = await readdir(client, { recursive: true });
  for (const path of files.filter((file) => /\.(html|txt|rsc|js)$/.test(file))) {
    const text = await readFile(new URL(path, client), "utf8");
    assert.doesNotMatch(text, /LayoutLM|Faster R-CNN|0,922|WebProtégé|csi_etienne_mary|B1 \+ B2/i, path);
  }
});
