import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const htmlPath = path.resolve(process.cwd(), "index.html");
const html = fs.readFileSync(htmlPath, "utf8");

const errors = [];

// 1. Core HTML5 boilerplate checks
if (!/<!DOCTYPE html>/i.test(html)) errors.push("Missing <!DOCTYPE html> declaration");
if (!/<html[^>]*lang=["']en["']/i.test(html)) errors.push("Missing <html lang=\"en\"> attribute");
if (!/<meta[^>]*charset=["']UTF-8["']/i.test(html)) errors.push("Missing UTF-8 charset meta tag");
if (!/<meta[^>]*name=["']viewport["']/i.test(html)) errors.push("Missing viewport meta tag");
if (!/<title>.+<\/title>/is.test(html)) errors.push("Missing <title> element");

// 2. Verify required screens and modals exist
const requiredIds = [
  "welcomeScreen",
  "loginScreen",
  "signupScreen",
  "addMedicineModal",
  "addRecordModal",
  "medicineModal",
  "patientMedicinesTab",
  "doctorAppointmentsTab",
  "pharmacyOrdersTab",
];

for (const id of requiredIds) {
  const re = new RegExp(`id=["']${id}["']`);
  if (!re.test(html)) {
    errors.push(`Missing expected DOM element with id="${id}"`);
  }
}

// 3. Syntax-check every inline <script> block using Node's VM parser
const scriptRegex = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let scriptCount = 0;

while ((match = scriptRegex.exec(html)) !== null) {
  const code = match[1].trim();
  if (!code) continue;
  scriptCount += 1;
  try {
    new vm.Script(code, { filename: `index.html#script-${scriptCount}` });
  } catch (err) {
    errors.push(`Inline script #${scriptCount} syntax error: ${err.message}`);
  }
}

if (scriptCount === 0) {
  errors.push("Expected at least one inline <script> block in index.html");
}

if (errors.length > 0) {
  console.error("HTML/JS validation failed:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `Validation passed: index.html (${html.length} bytes), ${requiredIds.length} required UI elements verified, ${scriptCount} inline script block(s) parsed cleanly.`
);
