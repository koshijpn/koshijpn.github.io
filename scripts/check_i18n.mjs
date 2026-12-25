#!/usr/bin/env node
// Verifies that every interface string used by the eight-language pages exists
// in all eight languages. Dependency-free; run with: node scripts/check_i18n.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const languages = ["en", "ja", "zh-TW", "zh-CN", "ko", "th", "vi", "es"];
const catalogues = ["js/i18n.js", "js/i18n-full.js", "js/i18n-portfolio.js"];
const pages = ["index.html", "projects.html", "profile.html"];

const stub = { addEventListener() {}, dispatchEvent() {}, documentElement: {} };
const context = vm.createContext({ document: stub, window: {}, console });
const translations = vm.runInContext(`${catalogues.map(read).join("\n")}\n;translations`, context);

const used = new Set();
for (const page of pages) {
  for (const match of read(page).matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)) used.add(match[1]);
}
for (const script of ["js/projects.js", "js/github.js", "js/main.js"]) {
  for (const match of read(script).matchAll(/(?:\btr|githubTranslation|getTranslation\?\.|getTranslation)\("([a-zA-Z0-9.]+)"/g)) used.add(match[1]);
}
const projects = vm.runInContext(`${read("js/projects.js")}\n;({ featuredProjects, projectSummaryKeys, projectDetailTranslations })`, vm.createContext({ document: stub, window: {}, console }));
projects.featuredProjects.forEach((project) => used.add(`status.${project.status}`));

// Names and technology lists that are written the same way in every language.
const sameInEveryLanguage = new Set(["nav.github", "hero.eyebrow", "career.2021", "focus.frontend", "focus.offline"]);

const errors = [];
for (const language of languages) {
  if (!translations[language]) { errors.push(`${language}: catalogue missing`); continue; }
  for (const key of used) {
    if (!translations[language][key]?.trim?.()) errors.push(`${language}: missing "${key}"`);
    else if (language !== "en" && !sameInEveryLanguage.has(key) && translations[language][key] === translations.en[key]) errors.push(`${language}: "${key}" is still in English`);
  }
  for (const project of projects.featuredProjects) {
    const direct = project.translations?.[language];
    const keyed = projects.projectSummaryKeys[project.id] && projects.projectDetailTranslations[language]?.[project.id];
    if (language === "en" || direct) continue;
    if (!keyed || !translations[language][projects.projectSummaryKeys[project.id]]) errors.push(`${language}: project "${project.id}" is not translated`);
  }
}
// The contact page keeps its own catalogue.
const contactSource = read("js/contact-i18n.js").match(/const PAGE=(\{[\s\S]*?\n\});/)?.[1];
const contact = contactSource ? vm.runInNewContext(`(${contactSource})`) : {};
for (const language of languages) {
  for (const key of Object.keys(contact.en ?? { page: "" })) {
    if (!contact[language]?.[key]?.trim?.()) errors.push(`${language}: contact page is missing "${key}"`);
  }
}
if (errors.length) {
  console.error(`Translation check failed (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Translation check passed: ${used.size} strings and ${projects.featuredProjects.length} projects in ${languages.length} languages.`);
