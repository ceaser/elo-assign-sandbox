// Tiny app for exercising elo's /assign loop. Pure functions only, so the
// same file runs in the browser (index.html) and under `node --test`.

function add(a, b) {
  return a + b;
}

function reverse(value) {
  return Array.from(String(value)).reverse().join("");
}

function capitalize(value) {
  const chars = Array.from(String(value));
  if (chars.length === 0) {
    return "";
  }
  return chars[0].toUpperCase() + chars.slice(1).join("").toLowerCase();
}

function slugify(value) {
  return String(value)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function truncate(value, maxLength) {
  if (maxLength <= 0) {
    return "";
  }
  const chars = Array.from(String(value));
  if (chars.length <= maxLength) {
    return String(value);
  }
  if (maxLength === 1) {
    return "…";
  }
  return chars.slice(0, maxLength - 1).join("") + "…";
}

function wordCount(value) {
  const trimmed = String(value).trim();
  if (trimmed === "") {
    return 0;
  }
  return trimmed.split(/\s+/u).length;
}

if (typeof module !== "undefined") {
  module.exports = { add, reverse, capitalize, slugify, truncate, wordCount };
}
