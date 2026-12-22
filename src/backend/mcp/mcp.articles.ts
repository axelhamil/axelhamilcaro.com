import { SITE_URL } from "@/app/_config/site.constants";
import {
  type BlogPost,
  getAllPosts,
  getPostBySlug,
} from "@/src/backend/blog/blog.service";

const ARTICLE_SLUG = /^[a-z0-9-]+$/;
const STRONG_FIELD_WEIGHT = 3;
const MIN_WORD_LENGTH = 3;

function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function toArticleEntry(post: BlogPost) {
  return {
    slug: post.slug,
    title: post.title,
    url: `${SITE_URL}/blog/${post.slug}`,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags,
    date: post.date,
    dateModified: post.dateModified ?? post.date,
    originalAuthor: post.originalAuthor,
  };
}

function relevance(post: BlogPost, words: string[]) {
  const strong = normalize(
    [post.title, post.excerpt, post.category, ...post.tags].join(" "),
  );
  const body = normalize(getPostBySlug(post.slug)?.content ?? "");

  return words.reduce((score, word) => {
    if (strong.includes(word)) return score + STRONG_FIELD_WEIGHT;
    return body.includes(word) ? score + 1 : score;
  }, 0);
}

export function searchArticles(query?: string) {
  const posts = getAllPosts();
  if (!query?.trim()) return posts.map(toArticleEntry);

  const words = normalize(query)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= MIN_WORD_LENGTH);

  return posts
    .map((post) => ({ post, score: relevance(post, words) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ post }) => toArticleEntry(post));
}

export function getArticle(slug: string) {
  if (!ARTICLE_SLUG.test(slug)) return undefined;

  const post = getPostBySlug(slug);
  if (!post) return undefined;

  return { ...toArticleEntry(post), content: post.content.trim() };
}

type ArticleEntry = ReturnType<typeof toArticleEntry>;

function renderArticleHeader(article: ArticleEntry) {
  return [
    article.excerpt,
    "",
    `- Page: ${article.url}`,
    `- Category: ${article.category}`,
    `- Updated: ${article.dateModified}`,
    ...(article.originalAuthor
      ? [`- Original author: ${article.originalAuthor}`]
      : []),
    `- Slug: ${article.slug}`,
    "",
  ];
}

export function renderArticlesMarkdown(articles: ArticleEntry[]) {
  if (articles.length === 0)
    return "# Articles\n\nAucun article ne correspond à cette recherche.";

  return [
    "# Articles",
    "",
    ...articles.flatMap((article) => [
      `## ${article.title}`,
      "",
      ...renderArticleHeader(article),
    ]),
  ].join("\n");
}

export function renderArticleMarkdown(
  article: ArticleEntry & { content: string },
) {
  return [
    `# ${article.title}`,
    "",
    ...renderArticleHeader(article),
    article.content,
  ].join("\n");
}
