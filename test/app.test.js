const test = require("node:test");
const assert = require("node:assert");
const {
  add,
  reverse,
  capitalize,
  slugify,
  truncate,
  wordCount,
} = require("../app.js");

test("add sums two numbers", () => {
  assert.strictEqual(add(2, 3), 5);
});

test("reverse reverses ASCII text", () => {
  assert.strictEqual(reverse("hello"), "olleh");
  assert.strictEqual(reverse("a"), "a");
  assert.strictEqual(reverse(""), "");
});

test("reverse handles whitespace and Unicode text", () => {
  assert.strictEqual(reverse("  ab c  "), "  c ba  ");
  assert.strictEqual(reverse("café"), "éfac");
  assert.strictEqual(reverse("😀aé"), "éa😀");
});

test("capitalize uppercases the first character and lowercases the rest", () => {
  assert.strictEqual(capitalize("hello"), "Hello");
  assert.strictEqual(capitalize("hELLO wORLD"), "Hello world");
  assert.strictEqual(capitalize("a"), "A");
  assert.strictEqual(capitalize(""), "");
});

test("capitalize handles whitespace and Unicode text", () => {
  assert.strictEqual(capitalize("  hello"), "  hello");
  assert.strictEqual(capitalize("éclair"), "Éclair");
  assert.strictEqual(capitalize("😀mood"), "😀mood");
});

test("slugify normalizes text into a URL-friendly slug", () => {
  assert.strictEqual(slugify("Hello World"), "hello-world");
  assert.strictEqual(slugify("  Hello,   World!  "), "hello-world");
  assert.strictEqual(slugify("already-slugged"), "already-slugged");
  assert.strictEqual(slugify(""), "");
  assert.strictEqual(slugify("   "), "");
});

test("slugify handles Unicode accents and symbols", () => {
  assert.strictEqual(slugify("Café Crème"), "cafe-creme");
  assert.strictEqual(slugify("Über Straße"), "uber-strasse");
  assert.strictEqual(slugify("naïve — résumé"), "naive-resume");
  assert.strictEqual(slugify("100% pure!"), "100-pure");
});

test("truncate leaves text within the limit unchanged", () => {
  assert.strictEqual(truncate("hello", 5), "hello");
  assert.strictEqual(truncate("hello", 10), "hello");
  assert.strictEqual(truncate("", 3), "");
});

test("truncate shortens text to the maximum length with an ellipsis", () => {
  assert.strictEqual(truncate("hello world", 8), "hello w…");
  assert.strictEqual(truncate("hello", 4), "hel…");
  assert.strictEqual(truncate("hello", 1), "…");
  assert.strictEqual(truncate("hello", 0), "");
  assert.strictEqual(truncate("hello", -2), "");
});

test("truncate handles whitespace and Unicode text without splitting characters", () => {
  assert.strictEqual(truncate("   ", 2), " …");
  assert.strictEqual(truncate("café crème", 5), "café…");
  assert.strictEqual(truncate("😀😀😀", 2), "😀…");
});

test("wordCount counts whitespace-separated words", () => {
  assert.strictEqual(wordCount(""), 0);
  assert.strictEqual(wordCount("   \t\n  "), 0);
  assert.strictEqual(wordCount("hello"), 1);
  assert.strictEqual(wordCount("hello world"), 2);
  assert.strictEqual(wordCount("  one   two\tthree\nfour  "), 4);
});

test("wordCount handles Unicode text", () => {
  assert.strictEqual(wordCount("café crème"), 2);
  assert.strictEqual(wordCount("😀 😀"), 2);
  assert.strictEqual(wordCount("你好 世界"), 2);
});
