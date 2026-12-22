import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { getArticle, searchArticles } from "./mcp.articles";

describe("mcp articles", () => {
  test("a search ignores accents and ranks the article on the subject first", () => {
    const [first] = searchArticles("développeur disparu");

    assert.equal(first?.slug, "recuperer-projet-web-developpeur-disparu");
    assert.deepEqual(
      searchArticles("developpeur disparu"),
      searchArticles("développeur disparu"),
    );
  });

  test("an unrelated search finds nothing", () => {
    assert.deepEqual(searchArticles("xylophone"), []);
  });

  test("a translated article names its original author", () => {
    assert.ok(getArticle("therac-25")?.originalAuthor);
  });

  test("a slug cannot leave the blog folder", () => {
    assert.equal(getArticle("../../README"), undefined);
    assert.equal(getArticle("unknown-article"), undefined);
  });
});
