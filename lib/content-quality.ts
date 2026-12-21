// Soglia minima di testo per far indicizzare un articolo da Google.
// Gli articoli più corti restano visibili ai lettori ma hanno "noindex"
// e non compaiono nella sitemap, così non pesano come contenuti "sottili".

export const MIN_INDEXABLE_WORDS = 400;

type ArticleText = {
  introduction?: string | null;
  sections?: unknown;
};

function countWords(text: string): number {
  const plain = text
    .replace(/<[^>]*>/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .trim();
  return plain ? plain.split(/\s+/).length : 0;
}

export function articleWordCount(article: ArticleText): number {
  let words = countWords(article.introduction ?? "");
  if (Array.isArray(article.sections)) {
    for (const section of article.sections) {
      if (section && typeof section === "object") {
        const { heading, content } = section as {
          heading?: unknown;
          content?: unknown;
        };
        if (typeof heading === "string") words += countWords(heading);
        if (typeof content === "string") words += countWords(content);
      }
    }
  }
  return words;
}

export function isThinArticle(article: ArticleText): boolean {
  return articleWordCount(article) < MIN_INDEXABLE_WORDS;
}
